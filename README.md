# Simple CI/CD Demo Project

This is a beginner-friendly project for learning CI/CD with GitHub Actions and GitHub Pages deployment.

## Project structure

- `site/index.html` is the web page.
- `site/styles.css` contains the styling.
- `site/script.js` contains the browser logic.
- `app.py` contains a simple Python demo used in the CI job.
- `tests/test_app.py` contains automated tests.
- `.github/workflows/ci-cd.yml` contains the CI/CD pipeline.

## What the workflow does/D

When you push the code to GitHub or open a pull request, GitHub Actions will:

1. Check out the repository code.
2. Install Python and project dependencies.
3. Run the Python test cases with `pytest`.
4. Verify the website files exist.
5. Deploy the `site/` folder to GitHub Pages when code is pushed to `main`.

## How to open the website locally

```bash
start site/index.html
```

You can also double-click `site/index.html` from File Explorer.

## How to run the CI checks locally

```bash
pip install -r requirements.txt
python -m pytest tests -v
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

## How to enable deployment

1. Open your GitHub repository.
2. Go to `Settings` -> `Pages`.
3. Under source, make sure GitHub Pages is enabled for `GitHub Actions`.
4. Push to the `main` branch.
5. Open the `Actions` tab and wait for the deploy job to finish.
6. Your live site URL will look like:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
```

## Next step

If you want, this project can be extended later with:

- lint checks
- Docker
- a Flask backend
- deployment to Render or Azure
