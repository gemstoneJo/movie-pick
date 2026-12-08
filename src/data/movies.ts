import type { Movie } from "../types";

export const movies: Movie[] = [
  // 메인 영화
  {
    id: 1,
    title: "타이타닉",
    category: "로맨스",
    ageRating: "15세",
    showStatus: "상영 종료",
    runtime: 195,
    director: "제임스 카메론",
    poster: "/posters/titanic.png",
    synopsis:
      "1912년, 세계 최대의 여객선 타이타닉호에 탑승한 자유로운 화가 잭과 상류층 여성 로즈. 두 사람은 신분의 차이를 넘어 사랑에 빠지지만, 타이타닉호가 빙산과 충돌하면서 운명을 뒤흔드는 비극을 마주한다.",
    cast: [
      {
        id: 1,
        name: "레오나르도 디카프리오",
        role: "잭 도슨",
      },
      {
        id: 2,
        name: "케이트 윈슬렛",
        role: "로즈",
      },
      {
        id: 3,
        name: "빌리 제인",
        role: "칼 호클리",
      },
    ],
    reviews: [
      {
        id: 1,
        author: "영화광",
        rating: 10,
        comment: "시간이 지나도 감동이 변하지 않는 최고의 명작.",
      },
      {
        id: 2,
        author: "시네마러버",
        rating: 9,
        comment: "영상미와 음악, 배우들의 연기가 모두 훌륭하다.",
      },
      {
        id: 3,
        author: "무비홀릭",
        rating: 10,
        comment: "사랑과 희생에 대해 다시 생각하게 만드는 영화.",
      },
    ],
  },

  // 추천 영화 1
  {
    id: 2,
    title: "반지의 제왕: 반지 원정대",
    category: "판타지",
    ageRating: "12세",
    showStatus: "상영 종료",
    runtime: 178,
    director: "피터 잭슨",
    poster: "/posters/lord-of-the-rings.png",
    synopsis:
      "절대반지를 물려받은 호빗 프로도는 세상을 지배하려는 사우론에 맞서 반지를 파괴하기 위한 모험을 떠난다. 서로 다른 종족의 동료들과 함께 중간계의 운명을 건 여정을 시작한다.",
    cast: [
      {
        id: 1,
        name: "일라이저 우드",
        role: "프로도",
      },
      {
        id: 2,
        name: "이안 맥켈런",
        role: "간달프",
      },
      {
        id: 3,
        name: "비고 모텐슨",
        role: "아라곤",
      },
    ],
    reviews: [],
  },

  // 추천 영화 2
  {
    id: 3,
    title: "세 얼간이",
    category: "코미디",
    ageRating: "12세",
    showStatus: "상영 종료",
    runtime: 171,
    director: "라지쿠마르 히라니",
    poster: "/posters/three-idiots.png",
    synopsis:
      "인도의 명문 공과대학에서 만난 세 친구. 성적과 취업을 강요하는 경쟁 사회 속에서 자신이 진정으로 원하는 삶과 행복의 의미를 찾아가는 이야기를 그린다.",
    cast: [
      {
        id: 1,
        name: "아미르 칸",
        role: "란초",
      },
      {
        id: 2,
        name: "마드하반",
        role: "파르한",
      },
      {
        id: 3,
        name: "샤르만 조쉬",
        role: "라주",
      },
    ],
    reviews: [],
  },

  // 추천 영화 3
  {
    id: 4,
    title: "컨저링",
    category: "공포",
    ageRating: "15세",
    showStatus: "상영 종료",
    runtime: 112,
    director: "제임스 완",
    poster: "/posters/the-conjuring.png",
    synopsis:
      "새로운 집으로 이사한 페론 가족은 설명할 수 없는 초자연적인 현상을 경험한다. 가족의 요청을 받은 심령 연구가 워렌 부부는 집에 숨겨진 어두운 비밀을 조사하기 시작한다.",
    cast: [
      {
        id: 1,
        name: "패트릭 윌슨",
        role: "에드 워렌",
      },
      {
        id: 2,
        name: "베라 파미가",
        role: "로레인 워렌",
      },
      {
        id: 3,
        name: "릴리 테일러",
        role: "캐롤린 페론",
      },
    ],
    reviews: [],
  },
];
