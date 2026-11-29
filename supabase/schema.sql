-- Clutch: схема базы (Postgres / Supabase). Черновик v0.1

-- Игроки (вход через Telegram)
create table players (
  id            bigint primary key,               -- Telegram user id
  username      text,
  nick          text not null,                    -- игровой ник
  game_id       text unique,                      -- ID в Standoff 2 / WalkerX
  clan_tag      text,
  elo           int not null default 1000,
  calibration_left int not null default 10,       -- калибровка 10 матчей
  gold          numeric(12,2) not null default 0,
  role          text not null default 'player' check (role in ('player','moderator','admin')),
  league        text not null default 'DEFAULT' check (league in ('DEFAULT','QUAL','PRO')),
  region        text not null default 'RU',
  banned_until  timestamptz,
  referred_by   bigint references players(id),
  created_at    timestamptz not null default now()
);

-- Пати
create table parties (
  id          bigserial primary key,
  owner_id    bigint not null references players(id),
  league      text not null default 'DEFAULT',
  region      text not null default 'RU',
  join_mode   text not null default 'open' check (join_mode in ('open','request','closed')),
  min_elo     int,
  is_searching boolean not null default false,
  search_until timestamptz,
  created_at  timestamptz not null default now()
);

create table party_members (
  party_id  bigint references parties(id) on delete cascade,
  player_id bigint references players(id),
  joined_at timestamptz not null default now(),
  primary key (party_id, player_id)
);

create table party_requests (
  id         bigserial primary key,
  party_id   bigint references parties(id) on delete cascade,
  player_id  bigint references players(id),
  status     text not null default 'pending' check (status in ('pending','accepted','declined')),
  created_at timestamptz not null default now()
);

-- Матчи
create table matches (
  id          bigserial primary key,
  status      text not null default 'draft'
              check (status in ('draft','live','awaiting_result','on_review','confirmed','disputed','cancelled')),
  map         text,
  region      text not null default 'RU',
  captain_ct  bigint references players(id),
  captain_t   bigint references players(id),
  score_ct    int,
  score_t     int,
  winner      text check (winner in ('CT','T')),
  created_at  timestamptz not null default now(),
  finished_at timestamptz
);

create table match_players (
  match_id   bigint references matches(id) on delete cascade,
  player_id  bigint references players(id),
  team       text not null check (team in ('CT','T')),
  kills      int, deaths int, assists int,
  is_mvp     boolean default false,
  elo_before int,
  elo_delta  int,
  primary key (match_id, player_id)
);

-- Бан карт в драфте
create table match_map_bans (
  match_id  bigint references matches(id) on delete cascade,
  map       text not null,
  banned_by text not null check (banned_by in ('CT','T')),
  turn      int not null,
  primary key (match_id, map)
);

-- Скрины результатов от капитанов → модерация
create table match_reports (
  id           bigserial primary key,
  match_id     bigint references matches(id) on delete cascade,
  submitted_by bigint references players(id),
  screenshot_url text not null,
  score_ct     int,
  score_t      int,
  created_at   timestamptz not null default now()
);

create table moderation_reviews (
  id           bigserial primary key,
  match_id     bigint references matches(id) on delete cascade,
  moderator_id bigint references players(id),
  decision     text not null check (decision in ('confirmed','rejected','disputed')),
  comment      text,
  created_at   timestamptz not null default now()
);

-- История ELO (для графика в профиле)
create table elo_history (
  id         bigserial primary key,
  player_id  bigint references players(id),
  match_id   bigint references matches(id),
  elo_after  int not null,
  delta      int not null,
  created_at timestamptz not null default now()
);

-- Голда: все начисления и траты
create table gold_transactions (
  id         bigserial primary key,
  player_id  bigint references players(id),
  amount     numeric(12,2) not null,
  reason     text not null,               -- match_win, task, referral, contest, shop ...
  ref_id     text,
  created_at timestamptz not null default now()
);

create index on matches (status);
create index on match_players (player_id);
create index on elo_history (player_id, created_at desc);
create index on parties (is_searching, region, league);
