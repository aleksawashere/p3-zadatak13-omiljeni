# Filmoteka – omiljeni filmovi

Vežba za P3: Docker 5, Next.js 15, Git 5 · Vreme za izradu: 60 minuta

## Preduslovi

1. `username` je u formatu xyaaaabbbb (x – prvo slovo imena, y – prvo slovo prezimena, aaaa – godina upisa, bbbb – broj indeksa). Primer: **pg20220043**. Gde god u tekstu piše **username**, uneti svoj.
2. Sa udaljenog repozitorijuma klonirati strukturu projekta:

   ```bash
   git clone https://github.com/aleksawashere/p3-zadatak13-omiljeni.git
   ```

3. Pre bilo kakve izmene kreirati granu **username-resenje**. Na svom GitHub nalogu kreirati **prazan javni** repozitorijum **omiljeni-username**.
4. Potrebne informacije:
   1. Port kontejnera aplikacije: 3000
   2. Port na lokalnoj mašini: 3000
   3. Filmovi, registracija i prijava već rade. Stranica /omiljeni prikazuje komponentu FavoritesClient.
   4. getCurrentUser() je u `src/lib/auth.ts` i vraća podatke iz tokena (sub je id korisnika) ili null.
5. **NAPOMENE:** Ako aplikacija nije pokrenuta u trenutku provere, zahtevi 4–8 nose 0 poena.
6. **Uspešno urađen zadatak će imati: 1 imidž, 2 kontejnera, 1 imenovani volumen i 1 mrežu**
7. **Nakon završenog zadatka:**
   1. Pokrenuti skriptu checkit-omiljeni.sh komandom

      ```bash
      chmod +x checkit-omiljeni.sh
      sudo ./checkit-omiljeni.sh username
      ```

   2. Primer: **sudo ./checkit-omiljeni.sh pg20220043**

## Zahtevi

### Docker (5 poena)

**Zahtev 1** (1 p.) Dopuniti **Dockerfile**: prvo paketi (package.json i package-lock.json), pa ostatak projekta. Dokumentovati port. Za pokretanje koristiti **npm run dev** (oblik niza).

**Zahtev 2** (3 p.) Kreirati **compose.yaml**. Naziv aplikacije je **username-omiljeni**, a servisi su web i database.

1. Servis **web**:
   1. imidž **username-web** iz Dockerfile-a, kontejner **username-app**
   2. env fajl `./env/web.env`, port iz preduslova
   3. volumeni: projekat na `/app`, i posebno `/app/node_modules` i `/app/.next`
   4. pokreće se tek kada je baza **zdrava**
2. Servis **database**:
   1. imidž **postgres:17**, kontejner **username-baza**, env fajl `./env/database.env`
   2. volumen username-pgdata:/var/lib/postgresql/data
   3. provera: pg_isready -U student -d filmoteka
3. Oba servisa su na mreži čiji je naziv eksplicitno definisan u formatu **username-mreza**.
4. U `env/web.env` (DATABASE_URL) za host postaviti ime kontejnera baze.

**Zahtev 3** (1 p.) Pokrenuti aplikaciju Docker Compose-om u **detached** modu. U kontejneru web izvršiti npm skripte **db:migrate** i **db:seed**. Zatim kreirati fajl **username-docker.txt** sa rezultatima Docker komandi:

   ```bash
   echo "IMAGES" >> username-docker.txt
   ______________________ >> username-docker.txt
   echo "CONTAINERS" >> username-docker.txt
   ______________________ >> username-docker.txt
   echo "VOLUMES" >> username-docker.txt
   ______________________ >> username-docker.txt
   echo "NETWORKS" >> username-docker.txt
   ______________________ >> username-docker.txt
   ```

### Next.js (15 poena)

**Zahtev 4** (3 p.) U `src/db/schema.ts` kreirati tabelu **favorites**, pa generisati i primeniti migraciju.

| Polje | Kolona | Tip i pravila |
|---|---|---|
| id | id | uuid, primarni ključ, generiše se automatski |
| userId | user_id | uuid, obavezno, spoljni ključ ka users |
| movieId | movie_id | uuid, obavezno, spoljni ključ ka movies |
| createdAt | created_at | datum i vreme, podrazumevano trenutno vreme |

**Zahtev 5** (3 p.) Kreirati **POST /api/movies/[id]/favorite** (`src/app/api/movies/[id]/favorite/route.ts`). Provere idu ovim redom:

1. nije prijavljen: **401** i { error: "Niste prijavljeni" }
2. film ne postoji: **404** i { error: "Film ne postoji" }
3. film je već dodat: **409** i { error: "Film je već u omiljenim" }
4. inače upis za prijavljenog korisnika: **201** i nov red

**Zahtev 6** (3 p.) U istom fajlu kreirati **DELETE**, koji uklanja film iz omiljenih prijavljenog korisnika.

1. nije prijavljen: **401** i { error: "Niste prijavljeni" }
2. film nije u njegovim omiljenim: **404** i { error: "Film nije u omiljenim" }
3. uspešno uklanjanje: **200** i { id } (id filma)

**Zahtev 7** (3 p.) Kreirati **GET /api/favorites** (`src/app/api/favorites/route.ts`) i prikazati omiljene filmove.

1. Vraća samo filmove prijavljenog korisnika, sortirane po naslovu, sa poljima id, title i year. Bez prijave: **401** i { error: "Niste prijavljeni" }.
2. Komponenta **FavoritesClient** ih učitava pomoću **useEffect**. Ako odgovor nije uspešan prikazuje error, a za praznu listu **Nema omiljenih filmova.**

**Zahtev 8** (3 p.) Dodati dugmad za omiljene filmove.

1. U FavoritesClient svaki film ima dugme **Ukloni**, koje šalje DELETE i ponovo učitava listu.
2. **MovieCard** dobija opcioni prop **onFavorite** i dugme **U omiljene** prikazuje samo ako je prosleđen.
3. U MoviesClient napisati **addFavorite** (POST) i proslediti je samo kada je korisnik prijavljen. Posle klika prikazati poruku o uspehu ili error iz odgovora.

### Git (5 poena)

**Zahtev 9** (2 p.) Sav rad sačuvati na grani **username-resenje**, u **najmanje 3 commit-a**.

**Zahtev 10** (3 p.) Remote **origin** podesiti na svoj repozitorijum omiljeni-username i uraditi **push** grane. Poslednji commit mora biti isti lokalno i na GitHub-u.

