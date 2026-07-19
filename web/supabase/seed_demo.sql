-- Nabd — données de démo (chevaux fictifs)
-- À exécuter dans le Dashboard Supabase > SQL Editor, APRÈS schema.sql et
-- après avoir créé votre compte (inscription sur /signup).
--
-- Remplacez l'email ci-dessous par celui utilisé pour vous connecter à
-- l'application, puis exécutez tout le script. Il est ré-exécutable sans
-- risque : les anciens chevaux de démo (mêmes sensor_horse_id) et leurs
-- alertes sont supprimés avant d'être recréés.

do $$
declare
  v_user_id uuid;
  v_horse_id uuid;
begin
  select id into v_user_id
  from auth.users
  where email = 'VOTRE_EMAIL@EXEMPLE.COM'; -- <-- à remplacer

  if v_user_id is null then
    raise exception 'Aucun utilisateur trouvé avec cet email. Vérifiez que vous avez remplacé VOTRE_EMAIL@EXEMPLE.COM par l''email de votre compte Nabd.';
  end if;

  -- Nettoyage des chevaux de démo précédemment insérés (ré-exécution sûre)
  delete from horses
  where user_id = v_user_id
    and sensor_horse_id in (
      'cheval_02', 'cheval_03', 'cheval_08', 'cheval_14', 'cheval_17',
      'cheval_06', 'cheval_10', 'cheval_01'
    );

  -- ── Chevaux sains ──────────────────────────────────────────────
  insert into horses (user_id, nom, race, age, proprietaire, sensor_horse_id)
  values (v_user_id, 'Jument Amira', 'Barbe', 8, 'Youssef El Amrani', 'cheval_02');

  insert into horses (user_id, nom, race, age, proprietaire, sensor_horse_id)
  values (v_user_id, 'Étalon Ghazwan', 'Arabe-Barbe', 6, 'Hassan Ouazzani', 'cheval_03');

  insert into horses (user_id, nom, race, age, proprietaire, sensor_horse_id)
  values (v_user_id, 'Jument Nour', 'Barbe', 10, 'Fatima Zahra Bennis', 'cheval_08');

  insert into horses (user_id, nom, race, age, proprietaire, sensor_horse_id)
  values (v_user_id, 'Étalon Rayan', 'Arabe', 5, 'Omar Chraibi', 'cheval_14');

  insert into horses (user_id, nom, race, age, proprietaire, sensor_horse_id)
  values (v_user_id, 'Jument Salma', 'Barbe', 12, 'Khadija Alaoui', 'cheval_17');

  -- ── Chevaux à surveiller ───────────────────────────────────────
  insert into horses (user_id, nom, race, age, proprietaire, sensor_horse_id)
  values (v_user_id, 'Étalon Tarik', 'Arabe-Barbe', 7, 'Rachid Benjelloun', 'cheval_06')
  returning id into v_horse_id;

  insert into alertes (horse_id, niveau, message, canal, envoye_at, accuse_reception)
  values (
    v_horse_id, 'SURVEILLANCE',
    'Étalon Tarik montre des signes qui méritent une surveillance rapprochée.',
    'email', now() - interval '3 hours', true
  );

  insert into horses (user_id, nom, race, age, proprietaire, sensor_horse_id)
  values (v_user_id, 'Jument Yasmine', 'Barbe', 9, 'Nadia Fassi', 'cheval_10')
  returning id into v_horse_id;

  insert into alertes (horse_id, niveau, message, canal, envoye_at, accuse_reception)
  values (
    v_horse_id, 'SURVEILLANCE',
    'Jument Yasmine montre des signes qui méritent une surveillance rapprochée.',
    'email', now() - interval '1 day', false
  );

  -- ── Cheval en alerte ───────────────────────────────────────────
  insert into horses (user_id, nom, race, age, proprietaire, sensor_horse_id)
  values (v_user_id, 'Étalon Zaki', 'Arabe', 11, 'Karim Idrissi', 'cheval_01')
  returning id into v_horse_id;

  insert into alertes (horse_id, niveau, message, canal, envoye_at, accuse_reception)
  values (
    v_horse_id, 'SURVEILLANCE',
    'Étalon Zaki montre des signes qui méritent une surveillance rapprochée.',
    'email', now() - interval '6 hours', true
  );

  insert into alertes (horse_id, niveau, message, canal, envoye_at, accuse_reception)
  values (
    v_horse_id, 'ALERTE',
    'Étalon Zaki montre un comportement anormal pouvant indiquer une blessure ou des symptômes de colique.',
    'les_deux', now() - interval '45 minutes', false
  );

  raise notice '8 chevaux de démo créés pour l''utilisateur %', v_user_id;
end $$;
