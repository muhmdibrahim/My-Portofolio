# Muhammed Ibrahim - Portfolio

My personal portfolio, built as a small full stack application instead of a
static page: a **Django + Django REST Framework** API serves the content, and a
**React (Vite)** frontend renders it.

Live site: <https://muhammedibrahim.vercel.app/>

## Structure

```
api/index.py        Vercel entrypoint (loads the Django WSGI app as a Function)
backend/            Django project: models, serializers, read-only REST API
frontend/           React + Vite single page app that fetches the API
```

The static `index.html`, `style.css` and `main.js` in the repository root are the
previous version of the site. They stay until the Django + React build is live on
the main domain.

### Backend

- `backend/portfolio/models.py` - `Profile`, `Experience`, `SkillGroup`, `Project`
- `backend/portfolio/serializers.py` - DRF serializers for those models
- `backend/portfolio/views.py` - one aggregate endpoint plus read-only viewsets
- `backend/portfolio/fixtures/seed.json` - the site content

Endpoints:

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET | `/api/site/` | Everything the page needs, in one request |
| GET | `/api/profile/` | The profile record |
| GET | `/api/experience/` | Work experience and education |
| GET | `/api/skills/` | Skill groups |
| GET | `/api/projects/` | Projects |

The API is read-only and needs no authentication.

### Frontend

- `frontend/src/App.jsx` - page layout, hero, theme toggle, contact section
- `frontend/src/sections/` - `Experience`, `Skills` and `Projects` components
- `frontend/src/api.js` - fetches `/api/site/`
- `frontend/src/icons.jsx` - inline SVG icons
- `frontend/src/useReveal.js` - scroll reveal animation hook
- `frontend/scripts/copy-cv.js` - copies the CV PDF from the repository root
  into the build so the download button always serves the committed file

## Running locally

Backend (Python 3.12):

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python backend/manage.py migrate
python backend/manage.py loaddata seed
python backend/manage.py runserver
```

Frontend (Node 20+):

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173, proxies /api to the Django server
npm run build    # production build in frontend/dist
```

## Deployment

Both parts deploy from this one repository to a single Vercel project:
`npm --prefix frontend run build` produces the static React build, and
`api/index.py` runs the Django app as a Python Function behind `/api/*`
(configured in `vercel.json`). Because a Function's filesystem is read-only
apart from `/tmp`, the SQLite database is created and seeded from
`backend/portfolio/fixtures/seed.json` on the first request of each instance.
