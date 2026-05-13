import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CardItem, type CardItemDevice } from "@/components/ui/CardItem";
import { Filter } from "@/components/ui/Filter";
import { Footer } from "@/components/ui/Footer";
import { GNB } from "@/components/ui/GNB";
import { IconNewpage } from "@/components/ui/Icon";
import { RecommendItem } from "@/components/ui/RecommendItem";
import { SearchBar } from "@/components/ui/SearchBar";
import "./Page.css";

const BANNER_IMAGE = "/images/showcase/banner.png";
const RECOMMEND_IMAGE = "/images/showcase/recommend-thumb.png";
const CARD_IMAGE = "/images/showcase/card-thumb.png";

interface RecommendGame {
  id: string;
  name: string;
}

const RECOMMEND_GAMES: RecommendGame[] = [
  { id: "r1", name: "메이플스토리" },
  { id: "r2", name: "던전앤파이터" },
  { id: "r3", name: "카트라이더 드리프트" },
  { id: "r4", name: "서든어택" },
  { id: "r5", name: "FIFA 온라인 4" },
];

interface FilterChip {
  key: string;
  label: string;
}

const FILTERS: FilterChip[] = [
  { key: "all", label: "#전체" },
  { key: "earlystage", label: "#얼리스테이지" },
  { key: "windows", label: "#Windows" },
  { key: "macos", label: "#macOS" },
  { key: "steam", label: "#Steam" },
  { key: "epic", label: "#EPIC" },
  { key: "android", label: "#Android" },
  { key: "ios", label: "#iOS" },
  { key: "playstation", label: "#PlayStation" },
  { key: "xbox", label: "#XBOX" },
  { key: "switch", label: "#SWITCH" },
  { key: "switch2-a", label: "#SWITCH2" },
  { key: "switch2-b", label: "#SWITCH2" },
  { key: "rpg", label: "#RPG" },
  { key: "action-rpg", label: "#액션 RPG" },
  { key: "casual", label: "#캐주얼" },
  { key: "fps", label: "#FPS" },
  { key: "aos-moba", label: "#AOS/MOBA" },
  { key: "event", label: "#이벤트" },
];

interface CardGame {
  id: string;
  name: string;
  category: string;
  updateBadge: boolean;
  devices: CardItemDevice[];
}

const CARD_GAMES: CardGame[] = [
  {
    id: "c1",
    name: "메이플스토리",
    category: "MMORPG",
    updateBadge: true,
    devices: ["desktop"],
  },
  {
    id: "c2",
    name: "던전앤파이터",
    category: "액션 RPG",
    updateBadge: true,
    devices: ["desktop"],
  },
  {
    id: "c3",
    name: "서든어택",
    category: "FPS",
    updateBadge: false,
    devices: ["desktop"],
  },
  {
    id: "c4",
    name: "FIFA 온라인 4",
    category: "스포츠",
    updateBadge: true,
    devices: ["desktop"],
  },
  {
    id: "c5",
    name: "마비노기",
    category: "RPG",
    updateBadge: false,
    devices: ["desktop"],
  },
  {
    id: "c6",
    name: "카트라이더 드리프트",
    category: "레이싱",
    updateBadge: true,
    devices: ["desktop", "mobile"],
  },
  {
    id: "c7",
    name: "바람의나라: 연",
    category: "MMORPG",
    updateBadge: false,
    devices: ["mobile"],
  },
  {
    id: "c8",
    name: "블루 아카이브",
    category: "RPG",
    updateBadge: true,
    devices: ["mobile"],
  },
];

function LoginBox() {
  return (
    <aside className="page-loginbox" aria-label="NEXON 계정 로그인">
      <div className="page-loginbox__buttons">
        <Button variant="primary" size="lg" className="page-loginbox__primary">
          NEXON ID 로그인
        </Button>
        <div className="page-loginbox__secondary-row">
          <Button
            variant="secondary"
            size="md"
            className="page-loginbox__secondary"
          >
            일회용 로그인
          </Button>
          <Button
            variant="secondary"
            size="md"
            className="page-loginbox__secondary"
          >
            QR 로그인
          </Button>
        </div>
      </div>
      <div className="page-loginbox__links">
        <div className="page-loginbox__links-left">
          <a className="page-loginbox__link" href="#">
            넥슨 ID 찾기
          </a>
          <a className="page-loginbox__link" href="#">
            비밀번호 찾기
          </a>
        </div>
        <a className="page-loginbox__link" href="#">
          회원가입
        </a>
      </div>
    </aside>
  );
}

export function Page() {
  return (
    <div className="page">
      <GNB />

      <div className="page__banner">
        <img
          src={BANNER_IMAGE}
          alt="마비노기 모바일 달밤의 늑대인간 카카오톡 이모티콘 신규출시"
          className="page__banner-image"
        />
      </div>

      <div className="page__container">
        <section className="page__section page__section--top">
          <div className="page__recommend">
            <h2 className="page__h1">추천게임</h2>
            <p className="page__recommend-subtitle">#최근에 많이 검색된</p>
            <div className="page__recommend-list">
              {RECOMMEND_GAMES.map((game) => (
                <RecommendItem
                  key={game.id}
                  imageSrc={RECOMMEND_IMAGE}
                  imageAlt={game.name}
                  name={game.name}
                  badge={<Badge variant="pick">Pick</Badge>}
                />
              ))}
            </div>
          </div>
          <LoginBox />
        </section>

        <section className="page__section page__section--games">
          <div className="page__games-header">
            <div className="page__games-title">
              <h2 className="page__h1">전체 게임</h2>
              <a className="page__community-link" href="#">
                <span>모바일게임 커뮤니티 모아보기</span>
                <IconNewpage size={24} aria-hidden />
              </a>
            </div>
            <SearchBar placeholder="게임명 검색" />
          </div>

          <div className="page__filters">
            {FILTERS.map((chip, index) => (
              <Filter key={chip.key} label={chip.label} active={index === 0} />
            ))}
          </div>

          <div className="page__cards">
            {CARD_GAMES.map((game) => (
              <CardItem
                key={game.id}
                imageSrc={CARD_IMAGE}
                imageAlt={game.name}
                name={game.name}
                category={game.category}
                style="vertical"
                updateBadge={game.updateBadge}
                devices={game.devices}
              />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
