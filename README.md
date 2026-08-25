# 🚶 Step Counter

> Une application web moderne et responsive pour suivre manuellement ses pas quotidiens, visualiser sa progression vers l'objectif de 10 000 pas et consulter son historique avec isolation stricte des données (**Supabase RLS**).

---

## 🚀 Stack Technique

* **Framework** : [Next.js](https://nextjs.org/) (App Router, React 19, TypeScript)
* **Base de données & Auth** : [Supabase](https://supabase.com/) (PostgreSQL + Row Level Security + Supabase Auth)
* **Styles & Design** : CSS Vanilla moderne avec Glassmorphism, animations fluides et thème sombre émeraude/indigo
* **Icônes** : [Lucide React](https://lucide.dev/)
* **Déploiement** : [Vercel](https://vercel.com/)

---

## ✨ Fonctionnalités V1

* 🎯 **Compteur du jour** avec objectif fixé à 10 000 pas.
* 📊 **Jauge de progression dynamique** avec messages d'encouragement et animation de complétion.
* ⚡ **Actions rapides** (+500, +1k, +2.5k, -500 pas) et saisie manuelle libre.
* 📏 **Métriques dérivées** : Distance estimée (km), calories brûlées (kcal) et temps actif (min).
* 📅 **Historique récent** des 14 derniers jours avec indicateurs d'accomplissement.
* 🔒 **Sécurité totale (RLS)** : chaque utilisateur ne peut lire ou modifier que ses propres données.

---

## 🛠️ Installation & Démarrage en local

### 1. Cloner le projet & installer les dépendances
```bash
git clone https://github.com/votre-compte/step-counter.git
cd step-counter
npm install
```

### 2. Configurer les variables d'environnement
Créez un fichier `.env.local` à la racine :
```env
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre-cle-anon-publique
```

### 3. Initialiser la base de données Supabase
1. Rendez-vous dans votre projet Supabase > **SQL Editor**.
2. Copiez et collez le contenu du fichier [`supabase/schema.sql`](supabase/schema.sql).
3. Cliquez sur **Run** pour créer la table `daily_steps`, les contraintes et les règles RLS.

### 4. Lancer le serveur de développement
```bash
npm run dev
```
Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 🌐 Déploiement sur Vercel

1. Poussez votre code sur **GitHub**.
2. Connectez-vous sur [Vercel](https://vercel.com/) et importez votre dépôt.
3. Dans la section **Environment Variables**, ajoutez :
   * `NEXT_PUBLIC_SUPABASE_URL`
   * `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Cliquez sur **Deploy**.

> **Important (Supabase Auth)** :
> Dans votre dashboard Supabase > **Authentication** > **URL Configuration** :
> * Définissez **Site URL** avec l'adresse de votre site Vercel (ex: `https://step-counter.vercel.app`).
> * Ajoutez `https://step-counter.vercel.app/auth/callback` dans les **Redirect URLs**.
