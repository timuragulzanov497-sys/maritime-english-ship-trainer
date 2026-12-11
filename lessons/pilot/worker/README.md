# Бэкенд сессий: Cloudflare Worker + KV

> После обновления API используйте актуальную инструкцию в `/README.md` репозитория.
> Создание требует `Authorization: Bearer TEACHER_SECRET`, чтение результатов и
> завершение — отдельный teacherToken из ответа создания сессии. Отправляются
> ответы (`answers`), баллы вычисляет сервер. Старые примеры ниже описывают
> прежний пилотный API и оставлены только как историческая справка.

Сессии и оценки живут только в рамках урока: создаются по кнопке
«Начать задания», удаляются по «Завершить урок» и автоматически через
24 часа (KV `expirationTtl: 86400`). Без этого бэкенда сайт работает
в демо-режиме — оценки видны только в том браузере, где их сдали.

## Развёртывание (нужен вход в Cloudflare)

```bash
cd site/worker
npx wrangler login            # откроется страница входа Cloudflare
npx wrangler kv namespace create ME_SESSIONS
# вставить id из вывода в wrangler.toml
npx wrangler deploy
```

Адрес после деплоя, например `https://me-lessons-sessions.<имя>.workers.dev`,
ввести на главной странице сайта в разделе «Подключение бэкенда».
Он сохраняется в localStorage браузера преподавателя.

## Проверка API вручную

```bash
BASE=https://me-lessons-sessions.<имя>.workers.dev
curl -X POST $BASE/api/session -H 'Content-Type: application/json' -d '{"topic":"water-transport"}'
# -> {"code":"ABC123"}
curl $BASE/api/session/ABC123
curl -X POST $BASE/api/session/ABC123/submit -H 'Content-Type: application/json' \
  -d '{"surname":"Иванов","group":"15 ММ","score":27,"max":30,"pct":90,"grade":5,"seconds":240}'
curl $BASE/api/session/ABC123/results
curl -X DELETE $BASE/api/session/ABC123
```

## Что не сделано в пилоте

- Нет авторизации преподавателя: код сессии (6 символов) — единственный
  секрет. Перед использованием вне одного класса добавить проверку.
- Нет пагинации результатов (на уроке их десятки — достаточно).
