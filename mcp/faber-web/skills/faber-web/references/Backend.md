# Backend: Django
- Django + Django REST Framework, served by Gunicorn. Django's pattern is MTV; here apply MVC layering: `Routes -> Controllers (API views) -> Services -> Repositories -> Models`. Serializers live in `Validators/`.
- MongoDB through PyMongo with one shared client and a pool set from env. Models are typed dataclasses. Do not use Django's ORM for Mongo data; write the migration runner as a management command.
- Type hints everywhere, checked with mypy. Format and lint with Ruff. Tests with pytest.
- `DEBUG=False` in production, strict `ALLOWED_HOSTS`, run `check --deploy`.
- Names: PascalCase folders, modules and classes. Keep `manage.py`, `__init__.py`, `settings.py` conventions, `management/commands/` and `test_*.py` as the tools require. Functions stay snake_case.
