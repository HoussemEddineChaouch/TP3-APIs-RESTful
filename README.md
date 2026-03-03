# 📘 TP3 – Introduction aux APIs RESTful

**Année Universitaire :** 2025/2026  
**Matière :** SoA et Microservices  
**Enseignant :** Salah Gontara  
**Classe :** 4 Info

---

## 📌 Description

Ce TP a pour objectif de comprendre le fonctionnement des APIs RESTful et de manipuler des données au format JSON en utilisant NodeJS.

Nous avons consommé plusieurs APIs publiques afin d’appliquer les concepts théoriques vus en cours.

---

## 🎯 Objectifs

- Comprendre les principes d’une API RESTful
- Effectuer des requêtes HTTP (GET)
- Manipuler et analyser des réponses JSON
- Utiliser deux méthodes de consommation d’API :
  - `fetch`
  - `axios`
- Tester différentes APIs publiques

---

## 🛠️ Technologies Utilisées

- Node.js
- JavaScript
- node-fetch
- axios
- OpenWeatherMap
- Open Library API
- NASA API
- RandomUser API

---

# 🌍 Partie 1 – Intégration de OpenWeatherMap

## 📌 Présentation

OpenWeatherMap est une API REST permettant d’obtenir des données météorologiques mondiales telles que :

- La météo actuelle
- Les prévisions
- Les données historiques

### 🔗 Endpoint utilisé

```
https://api.openweathermap.org/data/2.5/weather
```

### 🔧 Paramètres utilisés

- `appid` : clé API
- `q` : nom de la ville
- `units` : metric
- `lang` : fr

---

## 📂 Structure du Projet

```
tp-api/
│
├── app.js              (Version avec fetch)
├── appAxios.js         (Version avec axios)
├── openLibrary.js
├── nasa.js
├── randomUser.js
├── package.json
└── README.md
```

---

## ▶️ Installation

1. Cloner le projet ou télécharger les fichiers.

2. Installer les dépendances :

```bash
npm install
```

Si nécessaire :

```bash
npm install axios
npm install node-fetch
```

---

## ▶️ Exécution

### 🔹 Version fetch

```bash
node app.js
```

### 🔹 Version axios

```bash
node appAxios.js
```

---

## 📊 Résultats Attendus (Ville : Sousse)

Le programme affiche dans la console :

- Description météo (en français)
- Température (en °C)
- Humidité (en %)

---

# 🚀 Partie 2 – Test d’autres APIs RESTful

## 📚 Open Library API

Permet d’obtenir des informations sur des livres via requête GET.

Exemple :

```
https://openlibrary.org/search.json?q=javascript
```

---

## 🌌 NASA API

Permet d’obtenir l’image astronomique du jour (APOD).

Exemple :

```
https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY
```

---

## 👤 RandomUser API

Permet de générer un utilisateur aléatoire.

Exemple :

```
https://randomuser.me/api/
```

---

# 🧠 Concepts REST Appliqués

- Architecture client-serveur
- Communication via HTTP
- Méthode GET
- Format JSON
- Paramètres dans l’URL
- Gestion des erreurs

---

# ✅ Conclusion

Ce TP nous a permis de :

- Comprendre concrètement le fonctionnement d’une API RESTful
- Manipuler des données JSON en JavaScript
- Comparer `fetch` et `axios`
- Consommer plusieurs APIs publiques

La consommation d’APIs REST est essentielle dans les architectures SoA et Microservices, car elle permet l’échange de données entre différents services distribués.
