# Simple CI/CD Demo Project

This is a beginner-friendly Python project for learning CI/CD with GitHub Actions.

## Project structure

- `app.py` contains a simple calculator-style demo app.
- `tests/test_app.py` contains automated tests.
- `.github/workflows/ci-cd.yml` contains the GitHub Actions pipeline.

## What the workflow does

When you push the code to GitHub or open a pull request, GitHub Actions will:

1. Check out the repository code.
2. Install Python and project dependencies.
3. Run the test cases with `pytest`.
4. Run the Python app.
5. Upload the app output as an artifact.

## How to run locally

```bash
pip install -r requirements.txt
pytest
python app.py
```

## How to push this to GitHub

```bash
git init
git add .
git commit -m "Add simple CI/CD demo project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## How to see the workflow result

1. Open your GitHub repository.
2. Click the `Actions` tab.
3. Open the latest workflow run.
4. Check the test logs and download the `app-output` artifact.

## Next step

If you want, this project can be extended later with:

- lint checks
- Docker
- deployment to GitHub Pages, Render, or Azure
