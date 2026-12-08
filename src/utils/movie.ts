import type { Review, AgeRating } from "../types";

// 1. 상영 시간 변환 함수
export function formatRuntime(runtime: number): string {
  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  return `${hours}시간 ${minutes}분`;
}

// 2. 평균 평점 계산 함수
export function getAverageRating(reviews: Review[]): number {
  // 리뷰가 없을 경우 0 반환
  if (reviews.length === 0) {
    return 0;
  }

  let total = 0;

  for (const review of reviews) {
    total += review.rating;
  }

  return total / reviews.length;
}

// 3. 관람 등급 변환 함수
export function getAgeRatingLabel(ageRating: AgeRating): string {
  if (ageRating === "청불") {
    return "청소년 관람불가";
  } else if (ageRating === "전체관람가") {
    return "전체 관람가";
  } else {
    return `${ageRating} 이상 관람가`;
  }
}
