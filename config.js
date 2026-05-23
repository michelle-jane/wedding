/**
 * Nature Green Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: true,  // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "신랑 김진균",
    nameEn: "Groom",
    father: "아버지 김무학",
    mother: "어머니 강성자",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "신부 이성민",
    nameEn: "Bride",
    father: "아버지 이윤재",
    mother: "어머니 김정옥",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2026-08-29",
    time: "11:00",
    venue: "광명무역센터컨벤션",
    hall: "B동 3층 그랜드볼룸",
    address: "경기 광명시 일직로 72",
    tel: "02-899-3535",
    mapLinks: {
      kakao: "https://place.map.kakao.com/491238215",
      naver: "https://naver.me/5vJ3SJ98"
    }
  },

  // ── 인사말 ──
  greeting: {
    title: "소중한 분들을 초대합니다",
    content: "서로 다른 길을 걸어온 두 사람이\n이제 같은 길을 함께 걸어가려 합니다.\n\n저희의 새로운 시작을\n축복해 주시면 감사하겠습니다."
  },

  // ── 우리의 이야기 ──
  story: {
    title: "우리의 이야기",
    content: "여러분을 소중한 자리에 초대합니다."
  },

  // ── 오시는 길 ──
  // (mapLinks와 캘린더는 location 섹션 내에 포함)

  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      { role: "신랑", name: "김진균", bank: "신한은행", number: "110-209-369334" },
    ],
    bride: [
      { role: "신부", name: "이성민", bank: "국민은행", number: "669101-01-044221" },
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  meta: {
    title: "신랑 김진균 ♥ 신부 이성민 결혼합니다",
    description: "2026년 8월 9일, 소중한 분들을 초대합니다."
  }
};
