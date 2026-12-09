// Union 타입
export type Genre = "SF" | "코미디" | "로맨스" | "공포" | "드라마" | "판타지";

export type AgeRating = "전체관람가" | "12세" | "15세" | "청불";

export type ShowStatus = "상영 중" | "상영 예정" | "상영 종료";

// 영화 정보
export type Movie = {
  id: number;
  title: string;
  category: Genre;
  ageRating: AgeRating;
  showStatus: ShowStatus;
  runtime: number;
  director: string;
  poster: string;
  synopsis: string;
  cast: CastMember[];
  reviews: Review[];
};

// 출연진 정보
export type CastMember = {
  id: number;
  name: string;
  role: string;
};

// 리뷰 정보
export type Review = {
  id: number;
  author: string;
  rating: number;
  comment: string;
};

// 데이터 불러오기 상태
export type LoadStatus = "loading" | "success" | "error";

// 현재 화면의 종류
export type ViewMode = "list" | "detail";

// 리뷰 작성 폼 입력값
export type ReviewInput = {
  author: string;
  rating: number;
  comment: string;
};
