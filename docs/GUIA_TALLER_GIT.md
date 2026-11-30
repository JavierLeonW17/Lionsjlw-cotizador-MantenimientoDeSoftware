# Guía del taller Git y GitHub

Comandos exigidos en la actividad y dónde se usan: `add`, `commit`, `branch`, `remote`, `push`, `status`, `log`, `clone` y `.gitignore`.

## 1. Instalar y configurar Git

```bash
git --version
git config --global user.name "Brayan Javier León Wilchez"
git config --global user.email "correo-de-la-cuenta-de-github"
git config --list
```

## 2. Subir el proyecto base

```bash
git init
git status
git add .
git commit -m "chore: proyecto base del cotizador LionsJLW"
git branch -M main
git remote add origin https://github.com/JavierLeonW17/Lionsjlw-cotizador-MantenimientoDeSoftware.git
git remote -v
git push -u origin main
```

## 3. Comprobar el `.gitignore`

```bash
echo "prueba" > notas.log
git status        # notas.log no aparece porque coincide con la regla *.log
```

## 4. Implementar cada historia de usuario

Cada historia se registra como *issue* en GitHub y se trabaja en su propia rama:

```bash
git switch main
git pull origin main
git branch feature/hu03-descuento-volumen
git switch feature/hu03-descuento-volumen
git branch                      # la rama activa aparece con *
# ... programar y probar abriendo index.html ...
git status
git add js/app.js
git commit -m "feat(HU-03): agrega descuento por volumen"
git push -u origin feature/hu03-descuento-volumen
```

En GitHub se abre el *pull request* con `Closes #N` (número del issue) y se integra con **Merge pull request**.

## 5. Clonar y verificar el historial

```bash
git clone https://github.com/JavierLeonW17/Lionsjlw-cotizador-MantenimientoDeSoftware.git
cd Lionsjlw-cotizador-MantenimientoDeSoftware
git branch -a
git log --oneline --graph --all
git log --pretty=format:"%h | %an | %ad | %s" --date=short
```
