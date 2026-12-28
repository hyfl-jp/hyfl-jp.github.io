// Supabase 화면에서 복사한 두 값을 따옴표 안에 넣으세요.
// key 에는 publishable key (또는 anon public key)만 넣으세요. secret / service_role 키는 절대 넣으면 안 됩니다.
window.SITE_CONFIG = {
  url: "https://esrcsgfyzgwbpawpgzae.supabase.co",
  key: "sb_publishable_N2TjvE_18Z2c_PD08ppNZA_Ai31VrVH",
  // 구글 로그인 클라이언트 ID (공개해도 되는 값). 비우면 Supabase 주소를 거쳐 로그인함
  google: "294601076184-v7d11vvvi7trqnojrkpjofp7aouggh5q.apps.googleusercontent.com",
  // 개인 코드 로그인 (Supabase 에서 app.codes_on(true) 와 Allow anonymous sign-ins 도 켜야 함)
  codes: true,
  // 학교 교표. 빼려면 "" 로 바꾸면 됨
  emblem: "emblem.png"
};
