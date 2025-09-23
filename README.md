# 🎭 Playwright + GitHub Actions - Demo Repository

Toto repo je připraveno jako DEMO spouštění automatických Playwright testů v GitHub Actions.

## Co obsahuje tento projekt

- **Playwright testy** - základní e-shop testy s visual regression testing
- **GitHub Actions workflow** - automatické spouštění testů
- **Update snapshots workflow** - automatické aktualizace visual snapshotů přes PR
  TBD: Další workflow později: standardní testy, linting, scheduled runs
- **Best practices** - bezpečnostní nastavení a konfigurace

## K čemu je tento projekt určený :)

Tento projekt slouží jako **výukový materiál** pro testery, kteří se chtějí naučit:

- Jak nastavit Playwright testy v GitHub Actions
- Jak správně používat visual regression testing
- Jak spravovat GitHub Actions workflows a permissions
- Jak implementovat bezpečnostní best practices v CI/CD pipeline

## Na co toto repo NENÍ

Toto repo není určeno pro produkční použití. Slouží pouze jako demonstrační a výukový materiál.
**Není zde dovoleno používat actions ani další akce.** Pokud si chceš kód vyzkoušet, forkni si repo (viz níže) a vyzkoušej si GitHub Actions ve tvém vlastním repository.

## Jak správně forknout a nastavit tento projekt

Fork funkcionalita v Git slouží k vytvoření kopie repa do tvého vlastního GitHub účtu. To ti umožní experimentovat a dělat změny bez ovlivnění originálního repozitáře.

### 1. Fork repository

Jdi na GitHub a klikni na "Fork" tlačítko

### 2. Clone tvého forku (pokud chceš pracovat lokálně, jinak není potřeba)

```bash
# Odkaz získáš z tvého fork repositáře stisknutím "Code" tlačítka
git clone https://github.com/TVOJE_GITHUB_USERNAME/protest_github_actions.git
cd protest_github_actions
```

### 3. Instalace dependencies

```bash
# Nainstaluj Node.js dependencies
npm install

# Nainstaluj Playwright prohlížeče
npx playwright install
```

### 4. **DŮLEŽITÉ: Konfigurace GitHub Actions permissions**

Pro správné fungování GitHub Actions je potřeba povolit vytváření PR:

#### Repository Settings:

1. **Jdi do Settings tvého forku**
2. **Actions** → **General**
3. **Workflow permissions**:
   - Vyber **"Read and write permissions"**
   - Zaškrtni **"Allow GitHub Actions to create and approve pull requests"**
4. **Save**

Bez těchto nastavení workflow na update snapshotů nebude moci vytvořit nový Pull Request a aktualizace snapshotů spadne.

#### Branch Protection:

Pro zajištění bezpečnosti a kvality je dobré nastavit ochranu hlavní větve (main branch):

1. **Settings** → **Branches**
2. **Add rule** pro `main` branch:
   - **Require a pull request before merging**
   - **Require approvals** (alespoň 1)
   - **Require status checks to pass before merging**
   - **Allow force pushes** (zakázat!)

### 5. Test lokálního spuštění

```bash
# Spusť testy lokálně
npm test

# Spusť visual testy
npx playwright test --project=chromium tests/visual_tests.spec.ts

# Aktualizuj snapshoty (pokud je potřeba)
npx playwright test --update-snapshots
```

## Jak používat GitHub Actions workflows

**Zkontroluj, jestli jsou workflow aktivní v části Actions ve tvém repozitáři, případně si je aktivuj**

### Automatické testování při každém push/PR:

```yaml
# Spustí se automaticky při:
- push do main branch
- vytvoření pull requestu
- workflow soubor: .github/workflows/playwright.yml
```

### Manuální aktualizace snapshotů:

```yaml
# Spustí se manuálně z GitHub UI:
1. Jdi na "Actions" tab ve tvém repository
2. Vyber "Update Playwright Snapshots"
3. Klikni "Run workflow"
4. Workflow vytvoří PR s aktualizovanými snapshoty
```

## Klíčové koncepty pro studenty

### GitHub Actions Workflow komponenty:

- **Triggers** (`on:`): kdy se workflow spustí
- **Jobs**: jednotky práce (běží paralelně)
- **Steps**: jednotlivé kroky v job
- **Actions**: předpřipravené akce (`uses:`)
- **Permissions**: oprávnění pro GITHUB_TOKEN

### Playwright Visual Testing:

- **Snapshots**: baseline obrázky pro porovnání
- **Visual regression**: detekce změn v UI
- **Update snapshots**: aktualizace baseline po změnách
- **Cross-browser testing**: testování v různých browserech

### Git Best Practices:

- **Branch protection**: ochrana main branch
- **Pull requests**: code review proces
- **Automated testing**: CI/CD pipeline
- **Artifact storage**: ukládání test výsledků

## 🛠️ Užitečné příkazy

```bash
# Lokální development
npm test                           # Spustí všechny testy
npm run test:headed               # Spustí testy s GUI
npx playwright test --debug       # Debug mode
npx playwright show-report        # Zobrazí HTML report

# Visual testing
npx playwright test --update-snapshots    # Aktualizuj všechny snapshoty
npx playwright test visual_tests.spec.ts  # Jen visual testy
npx playwright test --project=firefox     # Jen Firefox testy
```

## 🔍 Troubleshooting

### Nejčastější problémy:

1. **"GitHub Actions is not permitted to create PR"**

   - Povol permissions v Settings → Actions → General viz kapitola: [Konfigurace GitHub Actions permissions](#-důležité-konfigurace-github-actions-permissions)

2. **"Snapshot changes not detected"**

   - Zkontroluj, že jsou soubory v git staging area
   - Workflow obsahuje `git add .` před `git diff`

3. **"Browser not found"**

   - Spusť `npx playwright install`

4. **"Tests failing in GitHub Actions but passing locally"**
   - Zkontroluj rozdíly v prostředí (fonts, screen resolution)
   - Použij `--update-snapshots` workflow

## Další zdroje

- [Playwright dokumentace](https://playwright.dev/)
- [GitHub Actions dokumentace](https://docs.github.com/en/actions)
- [Playwright Continuous Integration](https://playwright.dev/docs/ci)
- [Visual testing best practices](https://playwright.dev/docs/test-snapshots)

---

**⚡ Happy testing!**
