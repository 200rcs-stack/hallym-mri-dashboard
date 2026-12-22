/**
 * [백엔드 모듈 1] 부위별 MRI 표준 프로토콜 데이터베이스 (protocolsDB.js)
 * - 구조: brain, c-spine, chest, abdomen, pelvis, knee (6대 부위)
 * - 초보자 친화적 4단 구성:
 *   1) sequences: 스캔 시퀀스 순서
 *   2) easyGuide: 초보자도 바로 따라 하는 플랜 & 세팅 포인트
 *   3) pacsRule: PACS 및 외부 서버(ISP, JLK, Dynapex, Tera, BECAD) 전송 순서
 *   4) updates2026: 교수님/진료과별 최신 필수 지침
 */

export const technologistsList = [
  '채수인', '김성훈', '정재현', '조대현', '김영진', '장찬순', '이기현', '김도완', '최대용', '홍준기', '남도현'
];

export const bodyPartsConfig = [
  {
    id: 'brain',
    label: 'BRAIN / HEAD',
    name: 'BRAIN / HEAD',
    koLabel: '뇌 · 두경부',
    ko: '뇌 · 두경부',
    title: 'BRAIN & NEURO PROTOCOLS',
    searchKeywords: '머리 뇌 브레인 안와 내이도 뇌하수체 혈관 확산 관류 측두하악관절 부비동 brain mra dti perfusion sella orbit temporal pns tmj vessel wall',
    top: '11%', left: '50%', width: '18%', height: '11%',
    hotspot: { top: '11%', left: '50%' },
    img: '/mri_brain.png',
    mriImage: '/mri_brain.png'
  },
  {
    id: 'c-spine',
    label: 'SPINE / NECK',
    name: 'SPINE / NECK',
    koLabel: '척추 · 경부',
    ko: '척추 · 경부',
    title: 'SPINE & NECK PROTOCOLS',
    searchKeywords: '척추 목 허리 등 경추 흉추 요추 스파인 넥 금속 마킹 spine neck c-spine t-spine l-spine dti omar semac',
    top: '21%', left: '50%', width: '12%', height: '6%',
    hotspot: { top: '21%', left: '50%' },
    img: '/mri_spine.png',
    mriImage: '/mri_spine.png'
  },
  {
    id: 'chest',
    label: 'CHEST / HEART',
    name: 'CHEST / HEART',
    koLabel: '심장 · 유방 · 신경총',
    ko: '심장 · 유방 · 신경총',
    title: 'CHEST · HEART · BREAST PROTOCOLS',
    searchKeywords: '가슴 흉부 유방 심장 브레스트 하트 카디악 상완신경총 chest breast heart cardiac brachial plexus',
    top: '31%', left: '50%', width: '34%', height: '16%',
    hotspot: { top: '31%', left: '50%' },
    img: '/mri_chest.png',
    mriImage: '/mri_chest.png'
  },
  {
    id: 'abdomen',
    label: 'ABDOMEN',
    name: 'ABDOMEN',
    koLabel: '복부 · 간 · 담췌 · 소장',
    ko: '복부 · 간 · 담췌 · 소장',
    title: 'ABDOMEN · LIVER · MRCP PROTOCOLS',
    searchKeywords: '복부 배 간 담낭 췌장 담도 신장 부신 소장 프리모비스트 엔테로 레디프리 부스코판 liver abdomen mrcp pancreas kidney adrenal enterography',
    top: '42%', left: '50%', width: '32%', height: '14%',
    hotspot: { top: '42%', left: '50%' },
    img: '/mri_abdomen.png',
    mriImage: '/mri_abdomen.png'
  },
  {
    id: 'pelvis',
    label: 'PELVIS',
    name: 'PELVIS',
    koLabel: '골반 · 전립선 · 직장',
    ko: '골반 · 전립선 · 직장',
    title: 'PELVIS · PROSTATE · RECTAL PROTOCOLS',
    searchKeywords: '골반 전립선 직장 자궁 난소 고관절 대퇴골두 펠비스 프로스테이트 렉탈 pelvis prostate rectal hip',
    top: '52%', left: '50%', width: '28%', height: '10%',
    hotspot: { top: '52%', left: '50%' },
    img: '/mri_pelvis.png',
    mriImage: '/mri_pelvis.png'
  },
  {
    id: 'knee',
    label: 'EXTREMITY / MSK',
    name: 'EXTREMITY / MSK',
    koLabel: '사지 · 관절 (무릎·어깨·발목)',
    ko: '사지 · 관절 (무릎·어깨·발목)',
    title: 'EXTREMITY & MSK PROTOCOLS',
    searchKeywords: '무릎 어깨 발목 발 손목 팔꿈치 아킬레스건 종괴 사지 관절 봉와직염 knee shoulder ankle foot wrist elbow extremity mass cellulitis',
    top: '72%', left: '54%', width: '50%', height: '37%',
    hotspot: { top: '72%', left: '54%' },
    img: '/mri_knee.png',
    mriImage: '/mri_knee.png'
  }
];

export const initialProtocolsDB = {
  // ==========================================================================
  // 1. BRAIN / HEAD (뇌 · 두경부)
  // ==========================================================================
  brain: [
    {
      id: 'brain-basic',
      name: 'Brain 기본 통합 (Brain + MRA + Diffusion + Perfusion + CE)',
      tag: '핵심 기본',
      time: '20~30 Min',
      sequences: [
        'Survey (Scout)',
        'T2 Axial',
        'T1 Axial',
        'T2 FLAIR Axial',
        'SWI / SWIp (출혈, 철분침착 평가)',
        'T1 Sagittal',
        'T2 Coronal',
        '[처방 조합 시] Diffusion / MRA (3D TOF) / Perfusion / T1 SE CE (종양·BB 필수)'
      ],
      easyGuide: [
        'Brain 8대 처방 조합: ① Brain ② Brain+CE ③ Brain+MRA ④ Brain+MRA+CE ⑤ Brain+Diffusion ⑥ Brain+Diffusion+CE ⑦ Brain+MRA+Diffusion ⑧ Brain+MRA+Diffusion+CE',
        'Dynamic 조영제 주입 타이밍: Scan 1 → Scan 2 → Scan 1 → Scan 2 → [Scan 5 뜰 때] 조영제 투여!',
        'Infection(감염) 의심 시: MRA 추가 촬영',
        'MRA + Diffusion 처방인데 소견에 FLAIR 추가 나면: +FLAIR 추가 촬영',
        '3D Enhance만 MPR 재구성 영상을 만들고, Non-enhance(Brain + 3D T1 Ax 등)에서는 안 만든다.',
        '[전문지식 — ASL(Arterial Spin Labeling)] 조영제 없이 동맥혈 물 분자를 자기 표지해 뇌혈류량(CBF)을 측정하는 비조영 관류 기법. NS 뇌혈관 협착·종양 수술 전후 추적 및 신기능 저하 환자에서 DSC Perfusion과 상호보완적으로 필수 활용 (영상 전체 ISP 전송).'
      ],
      pacsRule: [
        '[Perfusion PACS 전송] 1200장 작업 후 2, 3, 4, 5, 6번만 PACS로 넘기고, 소스는 ISP · JLKPMI · Dynapacs로 넘긴다.',
        '[ISP - Perfusion 작업] FFE EPI PWI(1200장) → Neuro Perfusion → 5개 센스 파란색으로 구멍 없이 작업(2,3번째는 안 건드려도 됨) → Generator',
        '[ISP - BRAIN TOF 작업] Volume → BRAIN TOF → MIP → vol,lend → mra2 → batch → 왼쪽 24장 → clear bath → 위로 24장 (Carotid는 왼쪽으로 24장만)',
        '[TOF MIP 만드는 법] MRA: SPIN 3번째→Radial range→MIP2 / ROLL 1번째→Radial range→MIP1 | NECK: SPIN 3번째→Radial range→MIP2 (필터링)',
        '[Skyra Diffusion 전송] SCOUR SAG, ADC, MAG, PHA, SWI, B0, B1000 → JLK로도 전송! (단, thin section 소견 시 Ax 3mm stem 부위 B1000만 만들어 "3mm B-1000"으로 PACS만 넘기고 JLK는 제외)'
      ],
      updates2026: [
        '🚨 [NS Perfusion 지침] 신경외과(NS)에서 처방 나는 Perfusion 검사는 무조건 ASL을 추가 검사하고 영상 전체를 ISP로 전송해주세요.',
        '🚨 [응급실(ER) Diffusion → MRA 추가] 검사 중 추가는 기존처럼 처방변경 진행 / 응급실 복귀 후 추가는 Diffusion을 50% 처방으로 변경 후 매칭 MRA 처방을 다시 받아 나눠서 매칭 (응급실 처방변경: ☎️ 1576)'
      ],
      refImage: './refs/asl_perfusion_diagram.svg',
      refImages: [
        { src: './refs/asl_perfusion_diagram.svg', caption: 'NS Brain Perfusion: 비조영 ASL (Arterial Spin Labeling) 원리 & 한림 규칙 도해' }
      ],
      references: [
        {
          title: 'Recommended implementation of arterial spin-labeled perfusion MRI for clinical applications (ISMRM ASL White Paper)',
          journal: 'Alsop DC et al. · Magnetic Resonance in Medicine (2015) · PMID: 24715426',
          summary: '임상 뇌관류 MRI에서 PCASL(Pseudo-continuous ASL) 표준 촬영법 및 성인 PLD(1.8~2.0s) 권고안을 정립한 국제 합의 논문',
          url: 'https://pubmed.ncbi.nlm.nih.gov/24715426/'
        }
      ],
      notes: 'Brain + CE + MRA + Diffusion + Perfusion 표준 프로토콜 및 ISP/JLK 후처리 가이드'
    },
    {
      id: 'brain-3d-professors',
      name: 'Brain 3D & 교수님별 CE (전치만·홍용길·송준호) & NeuroQuant',
      tag: '최신개정·필수',
      time: '20~25 Min',
      sequences: [
        '[기본 Brain 3D] 촬영 후 MPR 재구성 (Coronal 1mm / Sagittal 1mm)',
        '[전치만 교수님 3D T2, 3D T1 CE] 0.8mm 스캔 → SAG, COR, AX 모두 1mm로 Recon',
        '[홍용길 교수님 / Brain + CE (Meta2)] BB (Black Blood) + SPACE',
        '[송준호 교수님 / Brain + CE] Philips: eTHRIVE (T1 SE CE 삭제) / Skyra: T1 VIBE FS AX CE (Cor→Sag 1mm, Sag→Cor 1mm)',
        '[Brain + MRA + Diffusion + 3D T1 Sagittal] NeuroQuant 진입 (Enhance 제외)',
        '[Brain + MRA + Diffusion + 3D T1 Axial] Neurodegenerative Dz (신경퇴행성 질환) 진입'
      ],
      easyGuide: [
        '전치만 교수님 3D: 3개 방향 모두 Recon 해야 하므로 SAG 영상을 충분히 넓게 스캔할 것 (타이트하면 Recon 시 잘림 주의!)',
        '홍용길 교수님 (NS): MO, MP, BE 환자의 전이암(특히 NSCLC 비소세포폐암)은 무조건 Meta2 (BB + SPACE) 처방으로 진행',
        '송준호 교수님 (NS): 일반 Brain + CE 시 eTHRIVE(필립스) / T1 VIBE FS AX CE(Skyra) 적용. 소견에 ORBIT FAT SUPPRESSION 있으면 T1 FS AX CE로 검사',
        'NeuroQuant: 소견에 있으면 NeuroQuant 프로토콜 안의 Nigrosome View 추가 촬영'
      ],
      pacsRule: [
        '[전치만 교수님 3D] 0.8mm 소스 영상을 Dynapex로 넘기고, PACS Verify 순서는 반드시 [SAG → COR → AX] 순서로 맞출 것!',
        '[Brain 3D CE 전송] Brain 3D CE 영상(BB, eTHRIVE, VIBE)은 Dynapex로 전송',
        '[NeuroQuant 전송] 소스는 NeuroQuant로 따로 전송 (Skyra: T1 MPRAGE SAG)'
      ],
      updates2026: [
        '🆕 [2026.09 전치만 교수님 3D 개정] 0.8mm 스캔 후 SAG/COR/AX 1mm Recon 방식으로 새로 저장됨. Dynapex 전송 + Verify 순서(SAG-COR-AX) 필수!'
      ],
      notes: '교수님별 지정 Brain 3D / CE 시퀀스 및 Dynapex 전송 규칙'
    },
    {
      id: 'brain-aortic-hearing',
      name: 'Brain + Aortic + Diffusion + CE (Hearing Loss / Vista View)',
      tag: '청력저하·특수',
      time: '30 Min',
      sequences: [
        'AAM Scout / Vessel Scout COR / Vessel Scout SAG',
        'T1 Ax / Diffusion / T2 Ax / T2 FLAIR Ax / T2 COR / SWI / Head TOF / T1 SAG',
        'T2 SPC 3D Ax (소견에 Vista view 추가 시 — Temporal 프로토콜에 있음)',
        'Angio 3D PRE',
        'Contrast (Gadolinium 15 mL)',
        'Cerebolus – CON (Angio 3D PRE 따라가기)',
        'Angio 3D POST → Spin image 만들기 (angio_3d post_SUB로)',
        'T1 VIBE FS Ax CE / T2 FLAIR Ax CE'
      ],
      easyGuide: [
        '증상: Hearing loss(청력 소실) 및 소견에 Vista view 추가 시 시행 (조영제 Gadolinium 15 mL)',
        'Vista View: 필립스는 3D T2 Vista 추가, Skyra에서는 T2 SPC 3D AX 추가',
        'Angio 3D POST 획득 후 Subtraction(angio_3d post_SUB)으로 Spin image 생성'
      ],
      pacsRule: [
        '전 시퀀스 및 Angio 3D POST Subtraction Spin 이미지 PACS 전송'
      ],
      updates2026: [],
      notes: '청각 소실 환자용 Brain + Aortic 혈관 조영 프로토콜'
    },
    {
      id: 'sella-protocol',
      name: 'Sella + CE (뇌하수체 Dynamic)',
      tag: '두경부·Dynamic',
      time: '15~20 Min',
      sequences: [
        'AC-PC 라인 맞추기 (Center는 Sella, 앞·뒤통수 다 나오게)',
        '[소아 환자 필수] 조영제 넣기 전에 T2 Full Axial 선행 촬영!',
        '조영 시작과 동시에 Auto Injection (Dynamic Trigger) 적용',
        'Dynamic 스캔 (Oversampling 설정: Phase 15 / AP 0)'
      ],
      easyGuide: [
        '★ Dynamic 대원칙: 모든 Dynamic 촬영은 Slice 개수를 건드리지 말고 무조건 Thickness(두께)로만 범위를 조정한다!',
        'Over Suppression 방지: Oversampling 적용 (Phase → 15, AP → 0)',
        '소아 안전 원칙: 소아는 조영제 주입 전 T2 Full Axial을 반드시 먼저 찍는다.',
        '[전문서적 팁 — MRI in Practice] 뇌하수체 미세선종(Microadenoma)은 정상 뇌하수체보다 조영증강이 지연되므로, 조영제 주입 직후 15~30초 간격의 고속 Dynamic T1 Coronal이 진단의 핵심입니다.'
      ],
      pacsRule: [
        '기본 시퀀스 및 Dynamic 시리즈 전송'
      ],
      references: [
        {
          title: 'Dynamic Contrast-Enhanced MRI of the Pituitary Gland (Sella Protocol)',
          journal: 'AJNR / ACR Pituitary Imaging Reference',
          summary: '뇌하수체 미세선종 검출을 위한 Thin-slice(2~3mm) Dynamic Coronal T1 촬영 및 조영 지연 대조 원리',
          url: 'https://pubmed.ncbi.nlm.nih.gov/?term=dynamic+contrast+enhanced+MRI+pituitary+microadenoma'
        }
      ],
      updates2026: [],
      notes: 'AC-PC 라인 정렬, 센터 Sella, Dynamic은 무조건 두께(Thickness)로 조정'
    },
    {
      id: 'temporal-iac-protocol',
      name: 'Temporal / IAC MRI (+ CE · 신규 3D T1 AX 처방)',
      tag: '신규처방·내이도',
      time: '20~25 Min',
      coilPosition: 'Head Coil (Brain Plane과 동일) · 청력저하/어지럼증 환자',
      contrastInfo: 'Non-CE (HI501A8R) 또는 + CE (HI501A9R) · 3D T1 AX 필수 추가',
      sequences: [
        'Full Brain Plane과 동일하게 진행 (Survey → T2 / FLAIR 등 기본)',
        'IAC High-Resolution 3D T2 (Vista view 소견 시: 필립스 3D T2 Vista / 지멘스 Skyra T2 SPC 3D Ax)',
        '[Mass / Lesion 의심 시] Diffusion(DWI) 추가',
        '[신규 처방 HI501A8R / HI501A9R] 기존 Temporal + "3D T1 AX" 필수 추가 스캔!'
      ],
      easyGuide: [
        'HI501A8R = MRI(IAC segment) + 3D T1(Axial) / HI501A9R = MRI(Temporal/IAC + CE) + 3D T1(Axial) — 신규 코드 2종 모두 3D T1 AX 누락 주의!',
        'Vista View 소견 시 필립스 장비는 3D T2 Vista, Skyra 장비는 T2 SPC 3D AX를 추가합니다.',
        '[전문서적 팁] 3D 고해상도 Heavily T2(CISS/FIESTA/VISTA/SPACE)는 밝은 뇌척수액(CSF) 배경에서 제7·8번 뇌신경(안면·전정와우신경)과 미세 혈관 루프(AICA)를 0.5~0.6mm 등방성으로 선명하게 분리합니다.'
      ],
      pacsRule: [
        '표준 Temporal/IAC 시퀀스 + 신규 처방(HI501A8R / HI501A9R) 시 3D T1 AX 포함 전송'
      ],
      updates2026: [
        '🆕 [2026.10 Temporal 신규 처방 2종] HI501A8R / HI501A9R 처방 시 반드시 "3D T1 AX"를 추가 검사해주세요!'
      ],
      refImage: './refs/temporal_new_orders.jpg',
      notes: '내이도(IAC) 전용 · 신규 3D T1 AX 처방 코드(HI501A8R/9R) 및 Vista View'
    },
    {
      id: 'orbit-pns-protocol',
      name: 'Orbit (안와) & PNS (부비동) MRI (+ CE)',
      tag: '두경부·안와/부비동',
      time: '20~25 Min',
      coilPosition: 'Head Coil · Orbit 검사 시 눈 감고 안구 움직임 금지 안내 필수',
      contrastInfo: 'CE 처방 시 T1 FS (SPIR/DFS) COR · AX · SAG 조영 스캔',
      sequences: [
        '[ORBIT + CE] COR: 양쪽 Orbit 여유롭게 포함 ~ Sella까지',
        '[NU에서 Orbit 추가 처방 시] Achieva: T1 FS Ax CE / Skyra: HEAD NEW → T1 TSE AX DFS GD 추가',
        '[EYE 처방 시] 기존 COR 지우고 head(head new X) → orbit → T2 DFS로 대체',
        '[PNS + CE] Scout → T2 COR → T1 COR → T2 DIXON AX → T1 AX → DWI → T1 SPIR COR/AX/SAG CE'
      ],
      easyGuide: [
        'Orbit 환자 안내: "눈알 움직이지 말고, 눈 감고 깜박이지 마세요" 사전 안내 필수! (안구 움직임은 Motion Artifact의 주원인)',
        'COR 커버리지: 양측 안구(Orbit)를 여유롭게 포함하여 뒤쪽 Sella(안장)까지 충분히 커버합니다.',
        '[전문서적 팁] 안와(Orbit)와 부비동(PNS)은 공기-뼈-지방 경계가 인접해 일반 Fat-Sat 실패가 잦으므로, Dixon 또는 STIR/DFS 지방억제로 시신경(Optic nerve) 조영증강을 선명하게 확보합니다.'
      ],
      pacsRule: [
        'Orbit / PNS 부위별 표준 Non-CE + CE(FS/SPIR) 3-Plane 전송'
      ],
      updates2026: [],
      notes: 'Orbit(눈 고정 안내·Sella까지 포함) & PNS(부비동 DWI+SPIR CE)'
    },
    {
      id: 'tmj-protocol',
      name: 'TM Joint MRI (측두하악관절 · Open / Closed Mouth)',
      tag: '턱관절·동적검사',
      time: '15~20 Min',
      coilPosition: 'Head/TMJ Coil · 센터는 인중(Philtrum) · 침 삼키지 마세요 안내',
      contrastInfo: '기본 Non-CE (폐구 Sag+Cor → 개구 Sag만 촬영)',
      sequences: [
        'Scout (센터: 인중)',
        'Closed Mouth (입 다물고): Sagittal (RT → LT) + Coronal 모두 촬영',
        'Open Mouth (입 벌리고, 바이트블록 고정): 마지막에 Sagittal만 촬영'
      ],
      easyGuide: [
        '환자 안내: 검사 중 "침 삼키지 마세요" 안내 필수! (침 삼킴 시 하악과두 움직임 발생)',
        '스캔 순서 주의: Sagittal은 반드시 오른쪽(RT)부터 시작하며, 좌우 라인 번호를 꼼꼼히 확인합니다.',
        '[전문서적 팁] 폐구(Closed)에서 관절원판(Disc) 전방 전위 여부를 확인하고, 개구(Open)에서 원판이 정상 위치로 정복되는지(Reduction vs Non-reduction) 비교 평가합니다.'
      ],
      pacsRule: [
        'Closed Mouth (Sag RT/LT + Cor) → Open Mouth (Sag RT/LT) 순서로 Verify'
      ],
      updates2026: [],
      notes: '센터 인중, Closed(Sag+Cor) 후 Open(Sag만), 오른쪽부터 시작'
    },
    {
      id: 'brain-dti-fmri',
      name: 'Brain DTI (확산텐서) & Brain Functional (fMRI)',
      tag: '기능·외장하드',
      time: '20~25 Min',
      coilPosition: '64 Channel Head Coil · AC-PC Line 정렬',
      contrastInfo: 'Non-CE 특수 기능 영상 (ISP · 외장하드 · Brain ex 전송)',
      sequences: [
        '① Scout (64 channel head coil)',
        '② 3D T1 Ax (AC-PC line 기준 정렬)',
        '③ 32 DIR b-1000',
        '↳ ④ 32 b-0 / ⑤ 32 b-1000 / ⑥ ADC',
        '[RM DTI 소견 시] T2 AX 추가 스캔',
        '[Brain Functional (fMRI)] ep2d_로 시작하는 영상 총 4개 + 3D 영상'
      ],
      easyGuide: [
        '외장하드 DICOM 내보내기(Export): 윈도우 버튼 → This PC → 외장하드 DTI 폴더 → 새로만들기(이름/아이디) → 1) 3D 폴더 2) DTI 폴더 생성',
        '3D 영상 내보내기: [F4] → 3D T1 AX → 디스크파일 → 브라우저 → Desktop → 외장하드 → 3D 폴더',
        'DTI 영상 내보내기: [F4] → 2Reg_32 DTI_b-1000 → 디스크파일 → 브라우저 → Desktop → 외장하드 → DTI 폴더'
      ],
      pacsRule: [
        '[PACS 전송] ①②③④⑤⑥ 모두 PACS로 넘기기',
        '[NS DTI] 신경외과(NS) DTI 검사는 ISP로 꼭 넘겨주세요!',
        '[RM DTI] 재활의학과(RM) DTI 검사 시 T2 AX 추가 소견 있으면 추가 검사 후 외장하드에 같이 넣어주세요!',
        '[Brain Functional] ep2d_로 시작하는 영상 총 4개 + 3D 영상을 "Brain ex"로 넘겨주세요!'
      ],
      updates2026: [
        '🚨 [DTI / fMRI 전송 체크] NS DTI → ISP 필수 전송 / RM DTI(T2 AX 소견) → 외장하드 동시 저장 / fMRI(ep2d_ 4개 + 3D) → Brain ex 전송'
      ],
      notes: '64채널 코일 사용, PACS 1~6번 전송 및 ISP/외장하드/Brain ex 전송 규칙'
    },
    {
      id: 'brain-vessel-wall',
      name: 'Brain Vessel Wall MRI (뇌혈관벽 고해상도 · KES)',
      tag: '혈관벽·최신처방',
      time: '25~30 Min',
      coilPosition: 'Head Coil · 고해상도 혈관벽(Black-Blood) 평가',
      contrastInfo: '조영 전/후 3D Black-Blood 비교 (동맥경화반·혈관염·박리 감별)',
      sequences: [
        '콘솔 폴더: [Brain Tumor Research (KES)] 하위 프로토콜 선택',
        'Brain 기본 + 3D TOF MRA (협착/병변 위치 확인)',
        '고해상도 3D T1 Black-Blood Pre & Post-CE (혈관벽 조영증강 평가)'
      ],
      easyGuide: [
        'Vessel Wall 처방이 나오면 콘솔에서 반드시 "Brain Tumor Research (KES)" 프로토콜로 진입해 검사합니다.',
        '[전문지식 — Vessel Wall MRI] 일반 MRA가 혈관 내강(Lumen)만 보는 반면, 고해상도 3D Black-Blood 기법은 혈류 신호를 억제해 혈관벽 자체의 비후·조영증강을 직접 시각화하여 동맥경화(편심성), 혈관염(동심성), 혈관박리(Intimal flap/Intramural hematoma)를 정밀 감별합니다.'
      ],
      pacsRule: [
        '3D TOF MRA + Vessel Wall Pre/Post-CE 고해상도 원본 및 MPR 전송'
      ],
      updates2026: [
        '🆕 [2026.10 Vessel Wall 처방] Vessel wall 처방이 나면 콘솔의 "Brain Tumor Research (KES)" 프로토콜로 검사해주세요.'
      ],
      references: [
        {
          title: 'Intracranial Vessel Wall MRI: Principles and Expert Consensus Recommendations of the ASNR',
          journal: 'Mandell DM et al. · AJNR (2017) · PMID: 27469212',
          summary: '뇌혈관벽 고해상도 3D Black-Blood MRI의 촬영 원칙과 동맥경화·혈관염·박리 감별 국제 합의 가이드라인',
          url: 'https://pubmed.ncbi.nlm.nih.gov/27469212/'
        }
      ],
      refImage: './refs/vessel_wall_protocol.jpg',
      notes: 'Vessel Wall 처방 → Brain Tumor Research (KES) 프로토콜 사용'
    },
    {
      id: 'brain-tle-parkinson-hfs',
      name: '특수 뇌 (뇌전증 TLE · 파킨슨 Nigrosome · 안면경련 HFS)',
      tag: '질환별 특화',
      time: '20~30 Min',
      coilPosition: 'Head Coil · 질환별 해부학적 정밀 각도(해마 수직 · Pons 라인)',
      contrastInfo: '질환별 전용 비조영/선택적 조영 (Angio 처방 구분 주의)',
      sequences: [
        '[Seizure / Epilepsy / TLE] T2 TSE Coronal 지우고 → T2 OBL Coronal + FLAIR OBL Coronal 추가',
        '[Nigrosome View (파킨슨병)] Sag, Cor 먼저 스캔 후 PC ~ Pons 끝 라인 기준 Oblique Coronal Sagittal 플랜',
        '[HFS (편측안면신경)] HFS 전용 프로토콜 사용 (+ 소견 나면 NS TOF Vertex 추가)'
      ],
      easyGuide: [
        'TLE (뇌전증): Slice plane을 Hippocampus(해마)의 long axis에 수직이 되게 세팅! Voxel에서 Cor에서 Sag로 바뀌지 않게 주의.',
        'Nigrosome View: 정상은 Swallow-tail(제비꼬리) 모양 관찰 가능 (파킨슨병 초기 진단 핵심 표지자 — 흑질 내 철분 침착으로 소실).',
        'Angio 처방 구분: (Brain 3D Angio)=MRA만 / (Brain + 3D Angio)=BRAIN+MRA / (Brain MRA + NECK MRA)=TOF만(3D X)'
      ],
      pacsRule: [
        '질환별 특화 Oblique / Nigrosome / HFS 시퀀스 전송'
      ],
      references: [
        {
          title: 'ILAE Recommendations for the Use of Structural MRI in the Care of Patients with Epilepsy (HARNESS-MRI)',
          journal: 'Bernasconi A et al. · Epilepsia (2019) · PMID: 31135966',
          summary: '뇌전증(TLE) 해마 경화증 검출을 위한 해마 장축 수직 고해상도 Oblique Coronal T2/FLAIR 표준 권고',
          url: 'https://pubmed.ncbi.nlm.nih.gov/31135966/'
        }
      ],
      updates2026: [],
      notes: '뇌전증(해마 수직 Obl Cor), 파킨슨(Swallow-tail), 안면경련(HFS)'
    }
  ],

  // ==========================================================================
  // 2. SPINE / NECK (척추 · 경부 — 부위·목적별 6개 완전 분리)
  // ==========================================================================
  'c-spine': [
    {
      id: 'c-spine-protocol',
      name: 'C-Spine MRI (+ 3D · Oblique Coronal · CE)',
      tag: '경추 단독·최신개정',
      time: '20~25 Min',
      coilPosition: 'Head/Neck + Spine Coil · Head First Supine · 삼킴/기침 최소화 안내',
      contrastInfo: 'CE 처방 시 HAND Inject 2~3분 후 스캔 (W만 전송 · 소아 CE COR 생략)',
      sequences: [
        'T-L T2 Scout (레벨 확인용 — "T2 Scout W" 1장에만 T1 또는 첫 이미지 마킹!)',
        'C-T2 DIXON SAG / C-T1 SAG',
        'C-T2 AX / C-T2 mFFE AX (또는 T2* MERGE) / C-T1 AX',
        '[C-Spine Obl Cor 소견 시] 꼭 3D 포함 처방으로 변경 → 3D SAG 영상으로 양측 Oblique Coronal MPR 리콘',
        '[C0 포함 소견 시] 필립스: AX 3개 복사(T2 mFFE AX, AX T2, AX T1) 후 C0·C-SPINE 지오네임 분리 표기 / 지멘스: C-SPINE 프로토콜 안에 C1~C0 3개 추가',
        '[CE 처방 시] Contrast (HAND Inject 2~3분 후 스캔 — W만 전송 / ※ 소아 Spine CE 시 CE COR 생략)'
      ],
      easyGuide: [
        'C-Spine Oblique Coronal (신경공 평가 전문팁): 경추 신경공(Neural Foramen)은 정중면에서 약 45° 앞바깥쪽을 향하므로, 3D SAG(VISTA/SPACE) 등방성 영상에서 양측 신경공 장축에 수직으로 사위 관상면(Obl Cor) MPR을 생성해야 신경근 압박을 정확히 평가할 수 있습니다.',
        'C0 포함 소견 시: 필립스는 AX 3개 복사 후 C0 따로 C-SPINE 따로 지오네임 표기, 지멘스는 C-SPINE 프로토콜 안에 C1~C0 3개 추가합니다.',
        'T-L T2 Scout 마킹 규칙 (고성혜 교수님): T1이 보이면 T1에 마킹, 키가 커서 T1 이후 스캔 시 첫 번째 이미지에 마킹 ("T2 Scout W" 하나에만!).',
        '[전문서적 팁 — MRI in Practice] 경추 전방 식도·기관지 삼킴 운동 및 경동맥 박동 인공물을 줄이기 위해 전방 Saturation Band(Pre-sat)를 경추 앞쪽에 정확히 배치하고, T2* mFFE(GRE)는 디스크-골극(Osteophyte)과 척수 내 회백질(H-shape) 감별에 핵심 역할을 합니다.'
      ],
      pacsRule: [
        '[C-Spine Obl Cor PACS 규칙 (2026.12)] PACS에서 방향을 맞추고 반드시 "오른쪽(RT)이 먼저" 나오도록 Verify! 전송 순서: [COR → OBL COR (RT 먼저) → AX]',
        '[C-Spine Contrast] 조영(CONTRAST) 영상은 W(Water)만 전송 (소아 Spine CE 시 CE COR 생략 가능)'
      ],
      updates2026: [
        '🆕 [2026.12 C-Spine Obl Cor 통합 지침] 소견에 C-spine obl cor 요청 시 ① 꼭 3D 처방으로 변경 ② 3D SAG 영상으로 리콘 ③ PACS 방향 맞추고 오른쪽(RT)이 먼저 나오게 Verify ④ 순서: [COR → OBL COR → AX]',
        '🆕 [소아 Spine CE 지침 — 김도완] 소아 Spine CE 검사 시 "CE COR"은 생략해도 됩니다.',
        '🚨 [고성혜 교수님 — C-Spine T-L T2 Scout 마킹] "T2 Scout W" 1장에만 T1(또는 첫 이미지) 마킹!'
      ],
      refImage: './refs/cspine_obl_cor_plan.jpg',
      refImages: [
        { src: './refs/cspine_obl_cor_plan.jpg', caption: 'C-Spine 양측 Oblique Coronal (신경공 45° 수직) 실제 MRI 플랜 각도' },
        { src: './refs/cspine_obl_cor_recon.jpg', caption: 'C-Spine Obl Cor 3D SAG 리콘 및 PACS 방향·순서(COR→OBL→AX) 콘솔' }
      ],
      references: [
        {
          title: '3D Isotropic T2-Weighted Oblique Coronal MPR for Cervical Neural Foraminal Stenosis',
          journal: 'AJNR / Korean Journal of Radiology · PubMed 임상 문헌',
          summary: '경추 신경공은 정중면과 약 45° 경사를 이루므로 3D 등방성 T2 영상에서 Oblique Coronal MPR을 생성할 때 신경근 압박 진단 정확도와 관찰자 간 일치도가 유의하게 향상됨',
          url: 'https://pubmed.ncbi.nlm.nih.gov/?term=oblique+coronal+cervical+neural+foramen+3D+MRI'
        }
      ],
      notes: '경추 단독 · Obl Cor(3D 처방+RT먼저+COR-OBL-AX), T-L Scout W 마킹, C0 분리, 소아 CE COR 생략'
    },
    {
      id: 't-spine-protocol',
      name: 'T-Spine MRI (+ CE · C6 절반 ~ L1)',
      tag: '흉추 단독',
      time: '20~25 Min',
      coilPosition: 'Spine Coil · 스캔 범위: 반드시 위쪽 C6 절반 ~ 아래쪽 L1까지 포함',
      contrastInfo: 'CE 처방 시 HAND Inject 2~3분 후 스캔 (W만 전송 · 소아 CE COR 생략)',
      sequences: [
        'Whole Spine Scout (C2 치아돌기부터 정확한 레벨 카운팅 확인)',
        'T-T2 DIXON SAG (범위: C6 절반부터 ~ L1까지 전체 포함)',
        'T-T1 SAG',
        'T-T2 AX / T-T1 AX (병변·압박골절·척수 압박 레벨 위주)',
        '[CE 처방 시] Contrast (HAND Inject 2~3분 후 스캔 — W만 전송 / ※ 소아 Spine CE 시 CE COR 생략)'
      ],
      easyGuide: [
        'T-Spine 필수 커버리지: 반드시 위쪽 C6 절반부터 아래쪽 L1까지 포함하여 흉추 전체(T1~T12) 레벨 카운팅 오류가 없도록 합니다.',
        'DIXON 4종(W/F/In/Out) 확인: PACS 전송 전 W(Water)와 F(Fat)가 뒤바뀌지 않았는지(Fat-Water Swap) 항상 확인하세요.',
        '[전문서적 팁 — MRI in Practice / MRIQuestions] 흉추(T-Spine)는 심장·대동맥 박동과 흉부 호흡 인공물, 그리고 흉수 주변 CSF Flow Void(뇌척수액 유동 인공물)가 가장 심한 부위입니다. 전방(Anterior) Saturation Band를 심장·대동맥 바로 앞쪽에 두껍게 배치하고, Phase 방향을 Head-Foot(또는 필요 시 Flow Compensation 적용)로 설정하면 흉수 압박·척수병증 영상 화질이 크게 향상됩니다.'
      ],
      pacsRule: [
        'Scout(C2 기준 레벨 확인) → T2 DIXON SAG 4개(Opp/In/Fat/Water) → T1 SAG → T2 AX → T1 AX → (CE 시 W만 전송)'
      ],
      updates2026: [
        '🆕 [소아 Spine CE 지침 — 김도완] 소아 Spine CE 검사 시 "CE COR"은 생략해도 됩니다.',
        '📌 금속 고정술(Metal)이 있는 흉추 환자는 [Whole Spine & Metal (O-MAR · SEMAC)] 프로토콜의 메탈 시퀀스를 추가하세요!'
      ],
      references: [
        {
          title: 'ACR–ASNR–SCBT-MR–SSR Practice Parameter for the Performance of MRI of the Adult Spine',
          journal: 'American College of Radiology (ACR) · Clinical Spine MRI Guideline',
          summary: '흉추 레벨 카운팅을 위한 경추-흉추 연속 로컬라이저 필수성, 전방 Saturation Band를 통한 심장/호흡 인공물 억제 및 DIXON 지방억제 표준 권고',
          url: 'https://mriquestions.com/flow-compensation.html'
        }
      ],
      notes: '흉추 단독 · 범위 C6 절반~L1 포함, CSF/심장 박동 Sat Band, Contrast W만, 소아 CE COR 생략'
    },
    {
      id: 'l-spine-protocol',
      name: 'L-Spine MRI (+ 3D · CE · DIXON 4종)',
      tag: '요추 단독·표준',
      time: '20~25 Min',
      coilPosition: 'Spine Coil · Feet First (허리 아래) · 범위 T10 중간 ~ S1 포함',
      contrastInfo: 'HAND Inject 2~3분 후 스캔 (W만 전송 · 소아 CE COR 생략)',
      sequences: [
        'Scout (C-T-L 레벨 확인용)',
        'L-T2 SPACE COR (처방이 3D일 때만 검사 → 양측 Femur head 포함 필수 & SAG MPR 작업!)',
        'L-T2 DIXON SAG (부족하면 장수 늘려 T10 중간 ~ S1까지 모두 포함되게)',
        'L-T1 SAG',
        'L-T2 AX / L-T1 AX (TR값 1000 안 넘기게! 넘으면 Base resolution 다운)',
        '[CE 처방 시] CONTRAST (HAND inject 2~3분 후 스캔 — W만 전송 / ※ 소아 Spine CE 시 CE COR 생략)',
        '[Diffusion 처방 시] DWI (ADC, b0 / b500 / b800)'
      ],
      easyGuide: [
        'L-Spine 3D (T2 SPACE COR): 반드시 양측 Femur head(대퇴골두)가 포함되게 스캔하고 SAG MPR 작업을 함께 진행합니다.',
        'L-T1 AX TR 제한: TR값이 1000을 넘기지 않도록 유지! (TR이 1000을 초과하면 Base resolution을 낮춰 조정합니다.)',
        '[구글 문서 DIXON 4종 원리] ① W(Water only): 지방 억제(T2 FS 역할), 염증·부종·종양 밝게 ② F(Fat only): 골수 지방 강조(T1 유사) ③ In(In-phase): 수분+지방 합산(깨끗) ④ Out(Opposed-phase): 수분-지방 상쇄 → 양성 압박골절(지방 잔존·신호감소) vs 악성 전이(지방 소실·신호유지) 감별에 핵심! ※ PACS에서 W, F 순서가 바뀌었는지(Swap) 항상 확인!',
        '[전문서적 팁 — MRIQuestions] 요추 AX 플랜은 추간판(Disc) 장축에 정확히 평행하게 각도를 맞추되, 다발성 디스크 탈출이나 척추측만증이 심한 경우 레벨별 Stack을 분리하거나 3D 등방성(SPACE/VISTA)으로 커버하면 부분용적효과(Partial Volume)를 줄일 수 있습니다.'
      ],
      pacsRule: [
        '[L-Spine PACS 전송] T2 SPACE COR(3D) + MPR SAG → T2 DIXON SAG 4개(W, F, In, Out — W/F 스왑 확인!) → T1 SAG → T2 AX → T1 AX → (Diffusion 있으면 ADC, b0/500/800) → (CE 시 W만 전송)'
      ],
      updates2026: [
        '🆕 [소아 Spine CE 지침 — 김도완] 소아 Spine CE 검사 시 "CE COR"은 생략해도 됩니다.',
        '📌 전척추 Composing이나 금속 고정술(Metal) 환자는 [Whole Spine & Metal (O-MAR · SEMAC)] 프로토콜을 함께 확인하세요!'
      ],
      references: [
        {
          title: 'Chemical Shift (Dixon) Imaging in Spine MRI: Differentiating Benign vs Malignant Vertebral Compression Fractures',
          journal: 'Radiographics / MRIQuestions · Dixon Technique Clinical Reference',
          summary: 'Dixon 4종 영상(Water, Fat, In-phase, Opposed-phase)을 단일 스캔으로 획득해 균일한 지방억제와 골수 병변(양성 골절 vs 악성 전이)을 정밀 감별하는 원리',
          url: 'https://mriquestions.com/dixon-method.html'
        }
      ],
      notes: '요추 단독 · 3D Femur head 포함, T10~S1 범위, TR≤1000, DIXON 4종 원리, DWI 전송'
    },
    {
      id: 'whole-spine-metal',
      name: 'Whole Spine (C-T-L Composing) & 금속 인공물 (O-MAR · SEMAC)',
      tag: '전척추·금속전용',
      time: '30~40 Min',
      coilPosition: 'Whole Spine Multi-Coil · C-T-L 3단 Composing · 금속 고정술 환자 전용',
      contrastInfo: '전척추 CE 시 W만 전송 · Metal 부위는 전용 O-MAR / SEMAC 시퀀스 적용',
      sequences: [
        '[Whole Spine Scout] ① C-T-L Scout ② C-T-L Scout ③ C-T-L Scout → MobiView (Composing)',
        '[지멘스 T2 Scout 설정] Overlap 60 이상 확보 + Saturation Band 2개 배치',
        '[필립스 신호 저하 해결] SHIM → PB volume으로 변경 & TR 1000 넘기지 않게 유지',
        'C-T-L T2 DIXON SAG (부위별 획득 후 전체 Composing 4종: Opp / In / Fat / Water)',
        '[필립스 Metal (O-MAR)] 기본 SAG T1 제외 → O-MAR 2개 추가 + AX 메탈 부위 위주 T2W 추가 (O-MAR 저장됨)',
        '[지멘스 Metal (SEMAC)] SEMAC SAG + STIR SEMAC SAG 추가 + Metal 부위 T2 AX 추가'
      ],
      easyGuide: [
        '수동 Composing 방법 (지멘스): Application → Patient → Save as all (메뉴얼 → Normalize 적용하여 이음새 밝기 균일화).',
        '필립스 신호 저하 대처: C-T-L 스캔 시 특정 구간 신호가 죽어서 나오면 즉시 SHIM을 "PB volume"으로 변경하고 TR을 1000 이하로 유지합니다.',
        '금속 고정술(Pedicle Screw/Cage) 부위 추가 지침: C/T/L 어느 부위든 금속이 삽입된 환자는 반드시 "메탈 부위만" T2 AX를 추가하고, 필립스는 O-MAR 2개, 지멘스는 SEMAC SAG + STIR SEMAC SAG를 적용합니다.',
        '[전문서적 팁 — MRI in Practice / MRIQuestions] 금속 주변 자화율 인공물(Susceptibility Artifact)을 줄이는 4대 원칙: ① GRE 대신 TSE/FSE 사용 ② Receiver Bandwidth(rBW) 대폭 증가 ③ Slice Thickness 얇게 ④ 지방억제는 CHESS(SPAIR) 대신 STIR 사용 + VAT(View Angle Tilting)/SEMAC·O-MAR(MAVRIC) 적용!'
      ],
      pacsRule: [
        '[Whole Spine 전송] Composing Scout → C-T-L T2 DIXON SAG Composing 4개(Opp/In/Fat/Water) → 부위별 T1/T2 AX → (CE 시 W만 전송)',
        '[Metal 환자 전송] O-MAR / SEMAC SAG·STIR 영상 및 Metal 부위 추가 T2 AX 함께 Verify'
      ],
      updates2026: [
        '🚨 [Metal 부위 추가 지침] Spine(C/T/L) 검사 시 Metal 고정술 부위만 T2 AX 추가 검사 필수! (필립스 O-MAR / 지멘스 SEMAC 프로토콜 저장 완료)'
      ],
      references: [
        {
          title: 'Metal Artifact Reduction in Spine MRI: VAT, SEMAC, and O-MAR Clinical Optimization',
          journal: 'MRIQuestions / RadioGraphics · PubMed 임상 가이드',
          summary: '척추 금속 나사(Pedicle screw) 주변 신호 소실과 기하학적 왜곡을 High Bandwidth, STIR, VAT, SEMAC/O-MAR로 최소화하는 물리 원리 및 임상 세팅',
          url: 'https://mriquestions.com/metal-artifact-reduction.html'
        }
      ],
      notes: '전척추 C-T-L Composing(수동 Normalize), 필립스 PB volume·O-MAR, 지멘스 Overlap≥60·SEMAC'
    },
    {
      id: 'spine-dti',
      name: 'MRI (DTI) - SPINE (경추 확산텐서 · C0~C7 / C1~C7 & MT)',
      tag: '특수·교수지침',
      time: '15~20 Min',
      coilPosition: 'Head/Neck + Spine Coil · 경추 움직임·삼킴 최소화 안내',
      contrastInfo: 'Non-CE (확산텐서 · MT 비조영 특수 검사)',
      sequences: [
        'AAH SCOUT (BRAIN 처럼)',
        'SAG = BRAIN 같이 (SPACE SAG)',
        'DTI AX: 기본 C1 ~ C7 BODY 전체 포함 / ★ 척추센터(SC) 장석인 교수님 처방 시 반드시 "C0 ~ C7"까지 AX 포함!',
        'brain ep2d → full cover',
        'with MT / without MT (Magnetization Transfer)'
      ],
      easyGuide: [
        '★ [척추센터(SC) 장석인 교수님 필수 지침] C-Spine DTI 검사 시 AX 범위를 반드시 "C0 ~ C7"까지 모두 포함해서 스캔합니다!',
        '기본 C-Spine DTI 개정(2026.12): 기존 C3~C7에서 AX Slice 개수가 증가되어 기본 C1~C7, 장석인 교수님 처방 시 C0~C7 전체 경추 레벨이 포함되도록 플랜합니다.',
        '[전문지식 — 경추 DTI & MT] 척수 압박(경추척수증) 환자에서 일반 T2 신호변화가 나타나기 전 미세 백질 손상(FA 감소, ADC/MD 증가) 및 탈수초(MT Ratio 변화)를 조기 정량 평가합니다.'
      ],
      pacsRule: [
        '[PACS 넘길 때] Scout → Space SAG → with MT → without MT → DTI AX (기본 C1~C7 / SC 장석인 교수님 C0~C7)'
      ],
      updates2026: [
        '🚨 [척추센터(SC) 장석인 교수님] C-Spine DTI 검사 시 AX 범위를 반드시 "C0 ~ C7"까지 모두 포함해서 검사해주세요!',
        '🆕 [2026.12.04 개정 — 채수인] C-Spine DTI AX 영상 Slice 개수를 증가시켰습니다. 기본 C1~C7 (장석인 교수님 C0~C7)까지 모두 포함해서 검사해주세요!'
      ],
      references: [
        {
          title: 'Diffusion Tensor Imaging (DTI) and Magnetization Transfer (MT) in Cervical Spondylotic Myelopathy',
          journal: 'AJNR / Spine · PubMed 임상 문헌',
          summary: '경추척수증에서 일반 T2 고신호 발현 이전 단계의 축삭 손상(FA)과 탈수초(MTR)를 조기 검출하는 척수 DTI·MT 기법',
          url: 'https://pubmed.ncbi.nlm.nih.gov/?term=cervical+spondylotic+myelopathy+DTI+magnetization+transfer'
        }
      ],
      notes: 'SC 장석인 교수님 C0~C7 AX 필수 포함 · 기본 C1~C7 확장 · Scout/Space SAG/MT 전송'
    },
    {
      id: 'neck-ce-ps',
      name: 'Neck + CE & 성형외과(PS) Neck Non-CE 프로토콜',
      tag: '경부·과별지침',
      time: '20 Min',
      coilPosition: 'Head/Neck Coil · 허리 위 Head First Supine (허리 아래 Feet First)',
      contrastInfo: 'Gado Hand Inject → eTHRIVE 3D 재구성 필수',
      sequences: [
        '[Neck + CE] MASS 위주로 검사 (소견, 전영상 반드시 참고)',
        'T2 DIXON AX / T1 AX / COR',
        'CE는 eTHRIVE만 해주고 3D 재구성 필수 생성 (조영제는 HAND INJECT)',
        '[PS(성형외과) 처방 NECK NON-CE] Neck 쪽만 T2 DIXON AX + T1 AX 추가 검사!'
      ],
      easyGuide: [
        'Mass 의심 시 적용하며, CE는 손 주사기(Hand inject)로 주입 후 eTHRIVE만 촬영하여 3D 재구성을 필수 생성한다.',
        '환자 체위 안내 대원칙: 허리 위 검사 → Head First / 허리 아래 검사 → Feet First.',
        '[전문서적 팁] 경부(Neck)는 공기-조직 경계(기도/부비동)로 인해 자장 불균일(B0 inhomogeneity)이 심하므로, 지방억제는 일반 Fat-Sat보다 Dixon 기법이 훨씬 균일한 영상을 제공합니다.'
      ],
      pacsRule: [
        '기본 시퀀스 + eTHRIVE 3D 재구성 전송 (PS Non-CE 처방 시 T2 Dixon Ax, T1 Ax 포함)'
      ],
      updates2026: [
        '🚨 [PS 성형외과 Neck Non-CE] PS에서 내는 처방 NECK NON-CE 검사 시 Neck 쪽만 T2 AX(T2 Dixon으로 검사), T1 AX를 추가로 검사해주세요!'
      ],
      notes: 'Mass 위주 검사, CE는 Hand Inject & eTHRIVE 3D, PS 처방 시 T2 Dixon Ax/T1 Ax 추가'
    }
  ],

  // ==========================================================================
  // 3. CHEST / HEART / BREAST (심장 · 유방 · 상완신경총)
  // ==========================================================================
  chest: [
    {
      id: 'heart-cardiac',
      name: '심장 MRI (Cardiac) 표준 프로토콜 및 상세 파라미터 표',
      tag: '심장·파라미터표',
      time: '45~50 Min',
      coilPosition: 'Body 18 Coil (DefineSAX 시 Body Coil 꺼짐 확인) · ECG 전극 부착 · 키/몸무게 필수 입력',
      contrastInfo: 'Gado15 권장 (주입속도 3 mL/sec) · 조영 후 15분 대기 TI-Scout',
      sequences: [
        'localizer (table line 맞춰주기) → localizer@isocenter (physio → captured cycle 클릭)',
        'DefineLongaxis (FOV 500, Thick 8, Slice 1 — marker 위치 확인)',
        'DefineSAX (shortaxis all: FOV 250~280, Thick 6, Gap 4mm(67%), Slice 12~13 — Body Coil 꺼지는지 반드시 확인!)',
        'T2 FS SAX (FOV 250, Thick 6, Gap 67%, Slice 10)',
        'T1Map_pre / T2Map_FLASH (FOV 300, Thick 6, Gap 200%, Slice 3)',
        'DynamicRest (FOV 250, Thick 8, Gap 200%, Slice 3 — 테스트 스캔 후 아티팩트 확인, 조영제 설명 후 스타트)',
        'CINE_4ch (조영제 주입 직후 검사!) / CINE_2ch / 3ch / CINE_SAX',
        'TI-Scout 15M (조영 후 15분 대기 필수! physio → captured cycle / not set 클릭)',
        'DE_4ch (기본 TI, 3장 고정) → DE_2ch (기존 TI+20, 3장 고정) → DE_SAX (기존 TI+40, 12장)',
        'T1Map_post (FOV 300, Thick 6, Gap 200%, Slice 3 — T1Map_pre 센터 추종)'
      ],
      easyGuide: [
        '1. 키, 몸무게 정확히 입력 필수: BSA(체표면적) 및 심실 용적 리포트에 직접 영향을 미치므로 반드시 정확한 수치 기입!',
        '2. 조영제: gado15 권장, 주입속도 3 mL/sec 설정',
        '3. SAR Limit 관리: FA(Flip Angle) 변경 시 10 내외일 때만 변경하며, 20~30 변경 시 대조도가 변하므로 RF mode로 변경 필요',
        '4. 체격 큰 환자: FOV 280까지 유연하게 확대, 아티팩트 방지를 위해 Oversampling 70% 적극 활용 (Body Coil 꺼짐 필수 확인)',
        '5. DE(지연조영) Slice 고정: DE_4ch 및 DE_2ch는 Slice를 3장으로 고정하며 임의로 늘리지 않도록 주의! (시간 경과에 따른 조영제 Wash-out 보정을 위해 TI +20 / +40 증가)',
        '6. [전문서적 팁 — SCMR / MRIQuestions] 3.0T bSSFP(TrueFISP/CINE)에서는 자장 불균일로 검은 띠(Dark Banding Artifact)가 생기기 쉬우므로, 국소 Shim과 `trufi delta freq`(주파수 오프셋) 조정으로 심근 밖으로 밴드를 밀어냅니다.'
      ],
      pacsRule: [
        'DE_4ch 등 지연조영 시 MAG + PSIR 모두 전송, 전 시리즈 PACS 전송'
      ],
      tableData: [
        { seq: 'localizer', fov: '-', thick: '-', gap: '-', slices: '-', note: 'table line 맞춰주기' },
        { seq: 'localizer@isocenter', fov: '-', thick: '-', gap: '-', slices: '-', note: 'physio -> captured cycle 클릭' },
        { seq: 'DefineLongaxis', fov: '500', thick: '8', gap: '-', slices: '1', note: 'marker 위치 확인' },
        { seq: 'DefineSAX (shortaxis all)', fov: '250 (큰체격 280)', thick: '6', gap: '4mm (67%)', slices: '12~13', note: 'oversampling 70% 적용. Body Coil 꺼지는지 반드시 확인!' },
        { seq: '(shortaxis subset)', fov: '-', thick: '8', gap: '200%', slices: '3', note: '-' },
        { seq: 'T2 FS SAX', fov: '250', thick: '6', gap: '67%', slices: '10', note: '-' },
        { seq: 'T1Map_pre', fov: '300', thick: '6', gap: '200%', slices: '3', note: 'DefineSAX 영상 띄우고 copy image position 적용 (LV 제일 넓은 곳)' },
        { seq: 'T2Map_FLASH', fov: '300', thick: '6', gap: '200%', slices: '3', note: '-' },
        { seq: 'DynamicRest', fov: '250', thick: '8', gap: '200%', slices: '3', note: '테스트 스캔 후 아티팩트 확인. 조영제 주입 설명 후 스타트' },
        { seq: 'CINE_4ch', fov: '250', thick: '-', gap: '-', slices: '1', note: '조영제 주입 직후 검사. oversampling 70%. 아티팩트 시 trufi delta freq 변경' },
        { seq: 'CINE_2ch / 3ch', fov: '250', thick: '6', gap: '-', slices: '1', note: 'Left two chamber / LVOT' },
        { seq: 'CINE_SAX', fov: '250', thick: '6', gap: '67%', slices: '12', note: 'concatenations 변경 확인 (숨 참는 시간 관련)' },
        { seq: 'TI-Scout 15M', fov: '-', thick: '-', gap: '-', slices: '-', note: 'captured cycle 클릭 (physio -> captured cycle / not set). 15분 대기 필수' },
        { seq: 'DE_4ch', fov: '250', thick: '6', gap: '-', slices: '3 (고정)', note: 'CINE_4ch 센터 추종. TI값 입력 필수. MAG+PSIR 넘김. slice 3장 고정' },
        { seq: 'DE_2ch', fov: '250', thick: '6', gap: '-', slices: '3 (고정)', note: 'CINE_2ch 센터 추종. 기존 TI값 + 20 적용. slice 3장 고정' },
        { seq: 'DE_SAX', fov: '250', thick: '6', gap: '67%', slices: '12', note: '기존 TI값 + 40 적용. concatenations 확인' },
        { seq: 'T1Map_post', fov: '300', thick: '6', gap: '200%', slices: '3', note: 'T1Map_pre 센터 추종' }
      ],
      references: [
        {
          title: 'SCMR Standardized Cardiovascular Magnetic Resonance (CMR) Protocols (2020 Update)',
          journal: 'Kramer CM et al. · Journal of Cardiovascular Magnetic Resonance · PMID: 32089132',
          summary: '국제심장MRI학회(SCMR) 표준 CINE, T1/T2 Mapping, TI-Scout 및 지연조영증강(LGE/PSIR) 촬영 지침',
          url: 'https://pubmed.ncbi.nlm.nih.gov/32089132/'
        }
      ],
      updates2026: [],
      notes: '키/몸무게 필수 입력, gado15(3ml/s), 15분 대기 후 TI-Scout, DE TI값(+20/+40) 규칙'
    },
    {
      id: 'cardiac-cied-safety',
      name: '심장 삽입기기(CIED: 심박동기 · Micra · AVEIR DR · ILR) X-ray 감별 & MRI 안전 가이드',
      tag: 'MRI안전·X-ray감별',
      time: '검사 전 필수확인',
      coilPosition: '검사 전 흉부 X-ray (PA + Lateral) 필수 확인 · MR Conditional (1.5T/3.0T) 검증',
      contrastInfo: '심장내과 MRI Mode 전환·복귀 협진 · Normal Mode (SAR ≤ 2.0 W/kg · B1+rms 제한)',
      sequences: [
        '① 흉부 X-ray (PA + Lateral) 확인: Generator(본체) 유무, Lead(전극선) 개수(0~3개), Tip 위치(RA/RV/CS), 단절/유기된 전극선(Abandoned lead) 여부 점검',
        '② 삽입 기기 4종 정확 감별: 일반형 Dual Chamber / 무전극선 Micra / 이중방 무전극선 Abbott AVEIR DR / 심장 기록계(ILR)',
        '③ MR Conditional 조건 검증: 제조사·모델별 허용 자장(1.5T 전용 vs 3.0T 허용), 삽입 후 6주 경과(전극선 안정화) 여부 확인',
        '④ 심장내과 MRI Mode 전환: 검사 직전 MRI Safe Mode(DOO/VOO/OVO) 변경 → 검사 중 ECG·SpO2 실시간 모니터링 → 종료 즉시 원래 모드 복귀',
        '⑤ 콘솔 안전 파라미터 설정: Normal Operating Mode 준수 (전신 SAR ≤ 2.0 W/kg 또는 기기 매뉴얼 B1+rms 상한 적용)'
      ],
      easyGuide: [
        '1. 일반형 심장박동기 (Dual Chamber): 좌측 쇄골 하부 금속 본체(Generator) + 전극선 2개. RA lead는 위쪽에서 J자 형태로 휘어 우심방에, RV lead는 아래쪽 심첨부(우심실)로 향함. (PA+Lateral로 전후 위치 및 단절 여부 확인 필수)',
        '2. 무전극선 심박동기 (Medtronic Micra): 쇄골 아래 Generator와 혈관 전극선 전혀 없음! 우심실 내부에 작은 총알/캡슐 형태 기기 1개만 단독 위치.',
        '3. 최신 이중방 무전극선 (Abbott AVEIR DR): 전극선 없이 우심방 1개 + 우심실 1개, 총 2개의 작은 무전극선 캡슐이 심장 내부에서 무선 통신으로 박동 동기화.',
        '4. 심장 기록계 (ILR — Reveal LINQ / Reveal XT / SJM Confirm): 좌측 전흉부 피하에 삽입된 길쭉하고 가느다란 막대/캡슐형 기기(전극선 없음). ⚠️ X-ray PA에서 심장 위에 겹쳐 보여도 실제로는 심장 내부가 아닌 "흉벽 피하" 위치! (Lateral X-ray로 감별)',
        '5. [전문지식 — MRI 안전 핵심] 단절되거나 방치된 전극선(Abandoned/Fractured lead)은 안테나 공명 효과로 끝단 RF 발열(Thermal injury) 위험이 매우 높아 원칙적 금기! ILR은 전극선이 없어 발열 위험은 매우 낮으나, 자장에 의해 기존 저장된 심전도 데이터가 덮어씌워질 수 있어 검사 전 데이터 백업 권장 및 흉부 영상 시 국소 자화율 아티팩트(Susceptibility artifact) 발생 가능.'
      ],
      pacsRule: [
        'PA X-ray만으로 기기 전후 위치(흉벽 피하 ILR vs 심장 내부 Micra)가 애매할 경우 반드시 Lateral(측면) X-ray를 함께 확인할 것!',
        '심박동기 환자는 심장내과 MRI Mode 전환·종료 후 원복 확인 및 검사 중 활력징후(SpO2/ECG) 모니터링 기록 유지'
      ],
      updates2026: [
        '🆕 [2026.12 심장 삽입기기 X-ray 감별 필수] ILR(흉벽 피하·심전도 기록) vs Micra(우심실 내부·박동 조절) vs AVEIR DR(우심방+우심실 2개 캡슐)을 정확히 감별하고, MRI 검사 전 X-ray 5대 포인트(Generator·Lead 개수·Tip 위치·단절 여부·추가 기기)를 반드시 확인하세요!'
      ],
      refImage: './refs/cied_4types_diagram.svg',
      refImages: [
        { src: './refs/cied_4types_diagram.svg', caption: '① 심장 삽입기기 4종(Dual Chamber·Micra·AVEIR DR·ILR) X-ray 위치 감별 도해' },
        { src: './refs/cied_pa_lat_checklist.svg', caption: '② PA vs Lateral 전극선·피하(ILR) 감별 원리 & MRI 전 X-ray 5대 체크리스트' },
        { src: './refs/ilr_vs_micra_xray.jpg', caption: '③ 실제 흉부 X-ray 비교: ILR(흉벽 피하) vs Micra(우심실 내부)' },
        { src: './refs/ilr_xray_features.jpg', caption: '④ 심장 기록계(ILR: Reveal LINQ · XT · SJM Confirm) X-ray 특징' }
      ],
      references: [
        {
          title: '2017 HRS Expert Consensus Statement on MRI and Radiation Exposure in Patients with Cardiovascular Implantable Electronic Devices (CIEDs)',
          journal: 'Indik JH et al. · Heart Rhythm (2017) · PMID: 28630017',
          summary: '심박동기·ICD·무전극선 기기 환자의 MR Conditional 조건, 단절 전극선(Abandoned lead) 위험성, MRI Mode 전환 및 모니터링 국제 표준 가이드라인',
          url: 'https://pubmed.ncbi.nlm.nih.gov/28630017/'
        },
        {
          title: 'Implantable Loop Recorders (ILR) & Leadless Pacemakers (Micra / AVEIR DR) MRI Safety',
          journal: 'MRIQuestions / Manufacturer MR Conditional Manuals (1.5T & 3.0T)',
          summary: 'ILR 검사 전 저장된 심전도 데이터 백업 권고 및 무전극선 이중방 심박동기(AVEIR DR) MRI Settings 전환 기준',
          url: 'https://mriquestions.com/loop-recorders.html'
        }
      ],
      tableData: {
        title: '심장 삽입기기(CIED) 4종 X-ray 감별 & MRI 안전 체크 비교표',
        headers: ['구분', '일반형 Dual Chamber', '무전극선 Micra', '이중방 AVEIR DR', '심장 기록계 (ILR)'],
        rows: [
          ['삽입 위치', '좌측 쇄골 하부 본체 + RA/RV', '우심실(RV) 내부 단독', '우심방(RA) 1개 + 우심실(RV) 1개', '좌측 전흉부 흉벽 피하'],
          ['X-ray 모양', '금속 Generator + 긴 전극선 2개', '작은 총알/캡슐형 1개', '작은 무전극선 캡슐 2개', '길쭉하고 가느다란 막대형 (45~62mm)'],
          ['전극선 (Lead)', '2개 (RA: J자형 / RV: 심첨부)', '없음', '없음 (두 기기 간 무선 동기화)', '전혀 없음 (심장 직접 연결 X)'],
          ['주요 기능', '심방·심실 박동 조절', '우심실 박동 조절', '심방·심실 이중방 박동 조절', '장기 심전도(ECG) 모니터링·기록'],
          ['MRI 검사 전 핵심', 'PA+Lat 단절선 확인 · MRI Mode · 6주 경과', '1.5T/3.0T MR Conditional · MRI Mode 전환', '제조사 조건 확인 · 두 캡슐 모두 MRI Mode', '전극선 없어 안전(MR Conditional) · 사전 데이터 백업 권장']
        ]
      },
      notes: 'Dual Chamber / Micra / AVEIR DR / ILR 4종 감별 도해 + PA/Lateral 체크리스트'
    },
    {
      id: 'breast-mri',
      name: 'Breast MRI + CE + DWI (유방 Dynamic & BECAD)',
      tag: '유방·BECAD',
      time: '30 Min',
      coilPosition: 'Breast 전용 코일 · Prone Position (엎드린 자세)',
      contrastInfo: 'Gado 2 mL/sec Auto Injector (1/7 Pre 끝난 직후 주입)',
      sequences: [
        'Localizer (BH)',
        'T2 AX (Dixon In / W)',
        'T2 SAG LT / T2 SAG RT',
        'DWI (b0, b900) - AX 따라가기 (처방 있을 때만 검사)',
        'Contrast (Gado 2 mL/sec Auto injector — 1/7 끝나면 바로 조영제 주입!)',
        'T1 SPAIR Ax 7Dynamic',
        'T1 DFS AXIALLY'
      ],
      easyGuide: [
        '조영 시작 타이밍: 방송 - 1분 10초 정도 Pre scan 완료 후 바로 조영제 주입 (즉, 1/7 끝나면 바로 조영제 주입!)',
        'DYN (NAME: 1Dyn - 6Dyn) 만들기: 1Dyn 소스 / 6Dyn 소스 → Evaluation → Dynamic Analysis → Subtraction → Exchange → Description에 1Dyn ~ 6Dyn',
        'MIP Volume 만들기: 1st Dynamic Subtraction 기반 — Roll) 1번 이미지: BREAST 3 / Spin) 3번 이미지: BREAST 4 (※ 1번방 필립스 장비는 1st Dynamic 소스로 만든다)'
      ],
      pacsRule: [
        '[Breast PACS 전송] Scout → T2 DIXON AX-IN → T2 DIXON AX-W → T2 SAG LT-W → T2 SAG RT-W → DWI(ADC 포함) → DYN Pre → 1Dyn 소스 + 1Dyn Sub(1dyn-pre) + MIP 3개 → 2Dyn 소스 + 6Dyn Sub(2dyn-pre) → 6Dyn 소스 + 6Dyn Sub(6dyn-pre) → 1Dyn~6Dyn → B0, B900 → DYN(AXIALLY)_W → Spin → Roll',
        '[Breast BECAD 전송] Dyn 소스: PRE / 1 / 2 / 3 / 4 / 5 / 6 | dwi 소스: DWI b0-900_tracew'
      ],
      updates2026: [],
      notes: '1/7 끝나면 조영제 주입, 1~6Dyn Subtraction 및 MIP(Roll/Spin), BECAD 전송'
    },
    {
      id: 'brachial-plexus',
      name: 'Extremity Upper : CE (Brachial Plexus Injury, 상완신경총)',
      tag: '신경총·3번방',
      time: '25~30 Min',
      coilPosition: 'Head/Neck Coil + Body Coil · Head First Supine',
      contrastInfo: 'Gado Hand Inject 후 타이머 3~5분 대기 후 DIXON T1 스캔',
      sequences: [
        'SAG 3D T2 → Volume에서 COR, AX 재구성',
        '3D STIR COR (위에 영상 나오면)',
        'T1 TSE COR (Angle 조정, spine center 처럼 맞추기)',
        'DIXON T2 AX (Angle 조정, C0 포함, COR 영상 보고 신경 나가는 것까지 포함)',
        'DIXON T2 RT / LT (Angle X, spine 쪽에서 신경 나가는 것까지 포함)',
        'DIXON T1 AX (조영제 Gado Hand inject 후 timer 3~5분 후 start scan)',
        'DIXON T1 COR',
        '3D STIR COR'
      ],
      easyGuide: [
        '소견: Brachial plexus injury R/O, HIVD post-traumatic (R) — Spine 프로토콜에 있으며 3번 방에서 시행!',
        '조영제 라인 주의: 조영 주입 부위는 반드시 검사 부위 반대쪽 팔 사용 (= Breast도 동일)'
      ],
      pacsRule: [
        'SAG 3D T2 (원본 + COR/AX 재구성) 및 전 시퀀스 전송'
      ],
      updates2026: [],
      notes: '3번방 Spine 프로토콜 내 위치, 반대쪽 팔 조영제 Hand inject 후 3~5분 뒤 스캔'
    }
  ],

  // ==========================================================================
  // 4. ABDOMEN (복부 · 간 · 담췌관 · 신장 · 소장)
  // ==========================================================================
  abdomen: [
    {
      id: 'liver-primovist',
      name: 'Liver MRI (Primovist + CE)',
      tag: '간·ISP/Tera필수',
      time: '30~35 Min',
      sequences: [
        'SCOUT (손 내리고 검사)',
        '1) T2 HASTE COR / 2) T2 HASTE AX',
        '   T1 VIBE OPP In AX / T1 VIBE E-DIXON AX',
        '5) T1 VIBE Q-DIXON AX - AX 따라가기 (S6 정도에 찍어라)',
        '6) HISTO (무조건 AX 영상이 나와야 한다!)',
        '   (※ MRCP 있는 경우 MRCP ROLL PROTOCOL 추가)',
        '3) T1 VIBE FS AX PRE - AX 따라가기 (prepare injector)',
        '4) Care Bolus - LEFT VENTRICLE에 찍고 AXIAL 이미지 잘 보기 (Primovist + Saline 1 mL/sec)',
        '   T1 VIBE FS AX Arterial / Portal Venous / COR 50s / AX 3 Min Delay / AX 10 Min Delay',
        '7) T2 FAST BLADE FS AX - AX 따라가기 (LIVER DOME에 잘 찍기)',
        '   DWI b50 / b400 / b800 & AX_TSE FS',
        '   T1 VIBE FS AX 20 Min Delay / T1 VIBE FS COR 20 Min Delay'
      ],
      easyGuide: [
        '조영제: Primovist + Saline, 주입속도 1 mL/sec (손 내리고 검사 — Primovist는 2mL/s로 빨리 넣으면 Transient Severe Motion(TSM) 호흡곤란이 생길 수 있어 1mL/s 권장!)',
        'Q-DIXON은 간 S6 레벨 정도에 촬영하며, HISTO는 무조건 Axial 영상이 나와야 함',
        '10분 지연과 20분 지연 영상 사이에 T2 FAST BLADE FS AX(Liver Dome 포함), DWI, AX_TSE FS를 찍는다.',
        '[전문서적 팁 — LI-RADS / MRIQuestions] Primovist(Gd-EOB-DTPA)는 20분 지연 간담도기(HBP)에서 정상 간세포로 흡수되어 간실질은 밝아지고 간세포암(HCC)·전이암은 검게(Hypointense) 대조되어 미세 병변 검출률이 극대화됩니다.'
      ],
      pacsRule: [
        '[LIVER PACS 전송] Scout → T2 COR → T2 AX → T1 VIBE...bh → T1 q-DIXON FF → T1 VIBE PRE → T1 AX ARTERY REG → T1 AX ARTERY SUB → T1 AX Venous → T1 COR 50S → T1 3M delay → T1 5M delay → T2 FAST BLADE FS AX → T2 long TE BH → T1 AX 20M delay → T1 COR 20M delay → DWI b50, 400, 800 + ADC → REPORT(HISTO, Q-DIXON)',
        '🚨 [외부 서버 필수] Liver 검사 영상은 ISP, TeraRecon으로 전체 꼭 넘겨주세요!!'
      ],
      references: [
        {
          title: 'ACR LI-RADS v2018 Technical Recommendations for Gadoxetate (Primovist) Liver MRI',
          journal: 'Chernyak V et al. · Radiology (2018) · PMID: 30251931',
          summary: 'Primovist 1 mL/sec 저속 주입을 통한 동맥기 호흡 인공물(TSM) 최소화 및 20분 지연 간담도기(HBP) 표준 프로토콜',
          url: 'https://pubmed.ncbi.nlm.nih.gov/30251931/'
        }
      ],
      updates2026: [
        '🚨 [이기현 선생님 공지] *Liver 검사 영상 ISP, TeraRecon으로 전체 꼭 넘겨주세요!! (테라 추가 완료)'
      ],
      notes: 'Primovist 1mL/s, 20분 지연 영상 포함, ISP & TeraRecon 전체 필수 전송'
    },
    {
      id: 'abdomen-ce-mrcp',
      name: 'Abdomen + CE + MRCP (복부·담도 조영)',
      tag: '복부 표준',
      time: '30 Min',
      sequences: [
        'SCOUT (손 내리고 검사)',
        'T2 HASTE COR / T2 HASTE AX',
        'T1 VIBE OPP In AX / T2 LONG TE AX / T1 VIBE E-DIXON AX',
        'T1 VIBE Q-DIXON AX - AX 따라가기 (S6 정도에 찍어라)',
        'HISTO (무조건 AX 영상이 나와야 한다)',
        '(MRCP 있는 경우 MRCP ROLL PROTOCOL 추가)',
        '3D MRCP-PACS ZOOMIT_SAT',
        'T1 VIBE FS AX PRE - AX 따라가기 (prepare injector)',
        'Care Bolus - LEFT VENTRICLE에 찍고 AXIAL 이미지 잘 보기 (Gado + Saline 2 mL/sec)',
        'T1 VIBE FS AX Arterial / Portal Venous / COR 50s / AX 3 Min Delay / AX 10 Min Delay',
        'MRCP RADIAL-ROLL',
        'DWI b50 / b400(100) / b800'
      ],
      easyGuide: [
        '조영제: Gadolinium + Saline, 주입속도 2 mL/sec (Primovist 1 mL/sec와 구분!)',
        '3D MRCP ZOOMIT_SAT 및 MRCP RADIAL-ROLL 포함',
        '원외 처방 대상과 확인: OBGY(산부인과), MO(종양내과), URO(비뇨의학과), MN(신장내과) Abdomen 처방은 원외 처방으로 진행!'
      ],
      pacsRule: [
        '[ABDOMEN PACS 전송] Scout → T2 COR → T2 AX → T1 VIBE AX..bh → T2 LONG HASTE bh → T1 q-DIXON FF → 3D MRCP_SAT → T1 VIBE PRE → T1 AX ARTERY REG → T1 AX ARTERY SUB → T1 AX Venous → T1 COR 50S → T1 3M delay 첫번째 → T1 5M delay 첫번째 → MRCP_ROLL → DWI b0, 100, 800 + ADC → REPORT(HISTO, Q-DIXON)'
      ],
      updates2026: [
        '🆕 [Abdomen 원외 처방 대상과 — 이기현·채수인] OBGY(산부인과), MO(종양내과), URO(비뇨의학과), MN(신장내과)에서 Abdomen 검사 처방 시 반드시 "원외 처방"으로 진행해주세요!'
      ],
      notes: 'Gado 2mL/s, 3D MRCP_SAT 및 MRCP_ROLL, OBGY·MO·URO·MN 원외 처방'
    },
    {
      id: 'pancreas-mrcp-only',
      name: 'Pancreas MRI & MRCP Only (+ RF Power 에러 해결법)',
      tag: '담췌관·에러대처',
      time: '15~20 Min',
      sequences: [
        '[Pancreas 시퀀스] Survey → Coronal → Axial → Axial Heavily (T2 heavy) → Dixon → DWI (※ Angle 들어가는 검사는 X)',
        '[MRCP Only] 끝에 프로토콜 3개 지우고 시작, Resp: 호흡(Respiratory trigger) 모드 사용',
        'COR: Heart 포함되게 설정',
        'Axial: Slim box 윗 라인은 횡경막 정도에(air 없는 게 좋음) → 간–담낭–췌관 전체 포함',
        'OBL: COR Accept 후 이미지 보고 Liver 안 잘리게, GB, Pancreas tail(췌미부)까지 포함',
        '3D GRASE: 최대한 Angle 안 주는 게 좋음 → 한꺼번에 wide angle 확보 (GB, pancreas tail 모두 포함)'
      ],
      easyGuide: [
        '호흡 조절 팁: 호흡 컨트롤이 어려운 환자이면 Thickness(두께)를 조정하여 스캔 시간을 맞춘다.',
        'Air Artifact 방지: Axial Slim box를 횡경막 근처 공기가 없는 곳에 맞춰 아티팩트 최소화.'
      ],
      pacsRule: [
        'Survey, COR, AX, Heavily T2, OBL, 3D GRASE 및 MIP 전송'
      ],
      updates2026: [
        '⚡ [MRCP Burst RF Power 에러 해결법] 1순위(시간 변동 없음): System → B1 Shim mode → TrueForm에서 "Volume-selective"로 변경 우선! / 2순위(시간 변동 있음): Sequence → Gradient mode → "Normal"로 변경 (안 될 시 "Whisper"로 변경)'
      ],
      notes: 'Angle 금지, 호흡 트리거 사용, Burst RF Power 에러 시 Volume-selective 변경'
    },
    {
      id: 'kidney-adrenal',
      name: 'Kidney & Adrenal MRI + CE (신장·부신)',
      tag: '신장·부신',
      time: '20~25 Min',
      sequences: [
        'Scout / T2 COR (손 내리고 검사)',
        'AX BH (3mm) - 아래 시퀀스 따라가기',
        'T1 VIBE _bh_AX - 범위가 좁아서 먼저 PLAN!',
        'T2 HASTE AX / T2 long TE AX',
        'SAG RT or LT (좌/우 선택) - 마킹 넣기(예: T2 HASTE RT SAG) [Aorta에서 Renal artery 나오는 거 다 포함되게!]',
        'T1 DIXON COR PRE - 첫번째 T2 COR 따라가기',
        'CONTRAST (Gado 2 mL/sec) & CARE BOLUS - 첫번째 T2 COR 따라가기 (DESCENDING AORTA 범위)',
        'T1 VIBE DIXON COR IMME W / 1min W / 3min W / 5min W',
        'DWI (b0, b400, b800)'
      ],
      easyGuide: [
        'T1 VIBE_bh_AX는 범위가 좁으므로 먼저 Plan을 잡아준다.',
        'SAG 촬영 시 좌/우 마킹 필수 기입, Aorta에서 Renal artery 나오는 부위가 모두 포함되도록 설정.'
      ],
      pacsRule: [
        '[Kidney PACS 전송] Scout → T2 COR → AX BH 3mm → T1 VIBE → T2 HASTE → T2 long → SAG Rt or Lt → T1 DIXON PRE W → T1 IMME W → T1 COR 3min W → T1 COR 5min W → T1 VIBE AX → ADC → DWI (b0, b400, b800)'
      ],
      updates2026: [],
      notes: 'Gado 2mL/s, 손 내리고 검사, Renal artery 분지 포함, 좌/우 마킹 필수'
    },
    {
      id: 'enterography',
      name: 'Enterography (소장 MRI) 프로토콜 및 음수·부스코판 지침',
      tag: '소장·전처치필수',
      time: '30~35 Min',
      sequences: [
        'Scout → Bowel check (stomach 살짝 걸치고 bladder 포함되게, angle 주고)',
        '💉 [1차 주사: 검사 시작 직전] Buscopan 0.5 amp',
        'T2 haste COR p3 mbh / T2 haste COR fs mbh',
        'truefisp COR bh → COR 따라가기 (위·아래 넓게, anal fistula 있으면 엉덩이까지)',
        'T2 haste fs tra mbh → Align pull down (꼬리쪽까지)',
        '💉 [2차 주사: DWI 스캔 전] Buscopan 0.5 amp',
        'ep2d diffusion COR b0, b800 (R-L) → COR 따라가기',
        '💉 [3차 주사: CE 조영 스캔 전] Buscopan 0.5 amp',
        'T1 vibe dixon COR bh pre → COR 따라가기 (prepare injector)',
        'Care bolus → COR 따라가기, 대퇴동맥 분지될 때 수동 start! (Gado 2 mL/sec)',
        'T1 VIBE dixon fs COR arterial / COR veno',
        'T1 VIBE fs Ax upper – Liver / Ax lower'
      ],
      easyGuide: [
        '1. 음수 프로토콜: 물 1리터에 레디프리(2포) 희석 → 검사 1시간 전부터 1시간 동안 지속 복용 → 다 마신 후 물 한 잔 추가 복용 → 복용 완료 15분 후 검사 시작!',
        '2. 부스코판(알피트) 총 1.5 amp 3회 분할 투여: ① 검사 시작 직전(0.5) → ② DWI 스캔 전(0.5) → ③ CE 스캔 전(0.5)',
        '3. Care bolus: 대퇴동맥(Femoral artery)이 분지될 때 수동 Start!'
      ],
      pacsRule: [
        '[Enterography PACS 넘기기] scout → Bowel check → T2 COR → T2 COR fs → T2 COR composition → T2 fs tra axial composition – DF → diffusion ADC – composition (소스가 밑에 나옴, 영상 b0, b800 만들어 넘김) → T1 dixon COR pre w → T1 dixon COR arterial w → T1 dixon COR veno w → T1 VIBE fs Ax upper – Liver → T1 VIBE fs Ax lower',
        '📌 [Combined 전송 원칙] PACS 전송 시 COR(관상면)과 AX(횡단면)은 개별 영상이 아닌 합친 영상(Combined/Composition)으로 구성하여 보낸다!'
      ],
      updates2026: [],
      notes: '레디프리 1L 음수(완료 15분 후 시작), 부스코판 0.5×3회 분할 투여, COR/AX Combined 전송'
    }
  ],

  // ==========================================================================
  // 5. PELVIS (골반 · 전립선 · 직장 · 고관절)
  // ==========================================================================
  pelvis: [
    {
      id: 'female-pelvis',
      name: 'Pelvis + CE (Female Pelvis, 여성 골반)',
      tag: '여성골반·Dynamic',
      time: '25~30 Min',
      sequences: [
        'Scout (Sagittal 상한 L5 정도까지, Axial은 pubic symphysis 포함)',
        'Kidney Scout (huge mass 이하로 지워주고 Couple 풀어서 따로 플랜)',
        'SAG / Axial 2 set / COR (Sag acception 후 같은 높낮이로 Cor 진행)',
        '14번 T1 3D AX → kidney plane',
        'DWI AX - AX 따라가기 (Dixon axial도 그대로 따라가야 함)',
        'T1 3D enhance PRE → SAG 따라가기',
        '조영제 Gado (Auto inject) → Immediately / 1min / 3min / 5min Dynamic',
        'T1 3D VIBE FS AX CE (KIDNEY) → SAG 따라가기',
        'T1 SAG CE / T1 AX CE / T1 3D VIBE AX CE'
      ],
      easyGuide: [
        '진경제(알피트) 사용, Ovary(난소) 안 잘리게 주의! 소견에 Vulva 있으면 생식기 다 포함되게 설정.',
        'Body coil 사용 시 pubic bone 포함, Axial로 pelvic cavity 전체 포함. Kidney scan 전 호흡 및 방송 안내.',
        '1min ~ 5min Subtraction: (DYN_W로) Evaluation → Dynamic Analysis → Subtraction → Exchange → Description (1min ~ 5min)'
      ],
      pacsRule: [
        '[Pelvis PACS 전송] Scout → Kidney Scout → SAG → Axial 2 set → COR → T1 AX FS → ADC → PRE W → Immediately W → 1min W, 1min W SUB → 3min W, 3min W SUB → 5min W, 5min W SUB → T1 SAG CE → T1 AX CE → T1 3D VIBE AX CE (Kidney, eTHRIVE, Survey 다 넘긴다)'
      ],
      updates2026: [],
      notes: '진경제(알피트) 사용, Kidney Scout 별도 플랜, 1~5분 Dynamic Subtraction 전송'
    },
    {
      id: 'prostate-mri',
      name: 'Prostate MRI + CE (전립선 정밀)',
      tag: '전립선·Center추종',
      time: '30 Min',
      sequences: [
        'Scout (Test 지우고 pause 밑으로 지우고 시작)',
        'T2 SAG / T2 COR / T2 AX (→ Center 따라가기)',
        'T1 AX / T1 AX UP',
        'Diffusion (b0, b50, b400, b800) → Center 따라가기',
        'T1 3D VIBE DIXON AX → Center 따라가기 (Pre scan 14초 2/12 하기 전 조영제 주입)',
        'T1 AX CE'
      ],
      easyGuide: [
        'SAR 경고창 뜨면: Flip Angle 클릭하여 조절',
        'Center 따라가기: T2 Axial, Diffusion, ENHANCE는 모두 Center 따라가기 적용!',
        'Diffusion FOV 조정: Diffusion은 FOV가 좁아 Position을 P(앞), L(뒤)로 조정하고, Reference line은 1번만 허용(Axial 중심선 정확히 맞추기)',
        '[전문서적 팁 — PI-RADS v2.1] 전립선 mpMRI에서 T2 Axial, DWI(고 b-value ≥ 1400 권장/ADC), DCE의 Slice 위치와 각도를 완전히 동일(Center 추종)하게 맞춰야 말초대(PZ)·이행대(TZ) 병변의 정확한 비교 판독이 가능합니다.'
      ],
      pacsRule: [
        '[Prostate PACS 전송] Scout → T2 SAG → T2 COR → T2 AX → T1 AX → T1 AX UP → Diffusion (b0, b50, b400, b800) → T1 3D VIBE DIXON AX → T1 AX CE'
      ],
      references: [
        {
          title: 'PI-RADS v2.1: Updated Technical Standards for Multiparametric Prostate MRI',
          journal: 'Turkbey B et al. · European Urology (2019) · PMID: 30898406',
          summary: '전립선 다중매개변수 MRI(T2W · DWI/ADC · DCE)의 동일 절편 정렬, 공간 해상도 및 조영 시간 해상도 국제 표준',
          url: 'https://pubmed.ncbi.nlm.nih.gov/30898406/'
        }
      ],
      updates2026: [],
      notes: 'Diffusion/Enhance Center 추종, Reference line 1번만 허용, Pre scan 14초(2/12 전) 주입'
    },
    {
      id: 'rectal-mri',
      name: 'Rectal MRI + CE (직장 정밀)',
      tag: '직장·DCE타이밍',
      time: '25~30 Min',
      sequences: [
        'Scout → T2 SAG → T2 COR → T2 AX',
        'T2 AX HR (Angle 자동으로 들어감)',
        'T2 FLAIR FS AX (Angle 자동으로 들어감)',
        'APC → AX 따라가기',
        'T1 VIBE FS PRE-W → AX 따라가기',
        'DCE (Dynamic Contrast Enhancement — Skyra 3/45, Achieva 5/45에 조영제 주입!)',
        'T1 VIBE FS POST-W',
        'DWI (b0, b100, b800)'
      ],
      easyGuide: [
        '조영제: Gadolinium 15 mL, 주입속도 2 mL/sec (Auto injector)',
        '장비별 조영제 주입 시작 타이밍: Skyra는 [3/45], Achieva는 [5/45]에 조영제 주입!',
        'DCE 범위 조정: Dynamic 시퀀스이므로 시간 보고 THICKNESS(두께)만 늘려야 한다.',
        '[전문서적 팁 — ESUR Rectal Guideline] 직장암 병기 결정(T-staging 및 CRM 평가)의 핵심은 종양 장축에 정확히 수직인 High-Resolution Oblique Axial T2(≤3mm, Fat-Sat 없음)입니다.'
      ],
      pacsRule: [
        '[Rectal PACS 전송] Scout → T2 SAG → T2 COR → T2 AX → T2 AX HR → T2 FLAIR FS AX → APC → T1 VIBE FS PRE-W → DCE → T1 VIBE FS POST-W → DWI (b0, b100, b800)'
      ],
      references: [
        {
          title: 'ESGAR/ESUR Consensus Guidelines on MRI for Clinical Management of Rectal Cancer',
          journal: 'Beets-Tan RGH et al. · European Radiology (2018) · PMID: 28455538',
          summary: '직장암 종양 수직 고해상도 Oblique T2 촬영, 직장간막근막(MRF/CRM) 침범 평가 및 항암방사선치료 후 DWI 판독 지침',
          url: 'https://pubmed.ncbi.nlm.nih.gov/28455538/'
        }
      ],
      updates2026: [],
      notes: 'Gado 15mL(2mL/s), 주입 타이밍(Skyra 3/45, Achieva 5/45), DCE는 두께로만 조정'
    },
    {
      id: 'hip-mri',
      name: 'MRI (Hip, 고관절)',
      tag: '고관절',
      time: '20 Min',
      sequences: [
        'Scout',
        'DIXON COR 4장 (opp, in, F, W) — Femur head 포함 필수!',
        'T1 COR',
        'T2 DIXON AX 4장 (opp, in, F, W)',
        'T2 AX / T1 AX',
        'SAG DIXON 4장 (opp, in, F, W)'
      ],
      easyGuide: [
        'COR 이미지 잘 보기 → Femur head(대퇴골두)가 무조건 포함되어야 함!'
      ],
      pacsRule: [
        '[MRI (Hip) PACS 전송] Scout → DIXON 4장 → T2 DIXON AX 4장 → T2 AX → T1 AX → SAG DIXON 4장'
      ],
      updates2026: [],
      notes: 'COR에서 Femur head 포함 필수, DIXON 4장 세트 전송'
    }
  ],

  // ==========================================================================
  // 6. EXTREMITY / MSK (사지 · 관절)
  // ==========================================================================
  knee: [
    {
      id: 'extremity-basic-mass',
      name: 'Extremity MRI 표준 (기본 + Mass · MSK Dynamic)',
      tag: '최신개정·필수',
      time: '20~30 Min',
      coilPosition: '부위별 전용 코일 (또는 Body Coil) · Mass 처방 시 Marker 부착 필수',
      contrastInfo: 'Soft Tissue/Bone Mass → MSK Dynamic 추가 (PS Skin Mass는 생략) · DWI 추가',
      sequences: [
        '두번째 Scout',
        'T2 DIXON COR (opp, in, F, W) — ※ 기존 T2 COR은 모든 Extremity에서 삭제!',
        'T1 COR',
        'T2 DIXON AX (opp, in, F, W)',
        'T2 AX / T1 AX',
        'T2 DIXON SAG (opp, in, F, W)',
        '[Mass 처방 시 추가] DWI (b = 50, 400, 800 권장)',
        '[Soft Tissue / Bone Mass] MSK Dynamic 추가 (ExamCards → Hospital → MSK Dynamic: 360 / 200 / 150 Dynamic 7-1min 중 FOV 맞춤 선택 · 1,2,3번방 모두 저장됨 / ※ PS Skin Mass는 생략!)',
        '[Cellulitis(봉와직염) 환자] DWI 검사 필수 추가!',
        '[CE 처방 시] CE: COR / AX / SAG'
      ],
      easyGuide: [
        '핵심 구성(Key Point): 기본 Cor 2(T2 Dixon + T1 Cor) / Ax 3 / Sag 1 (T2 Dixon Coronal의 In-phase가 T2 Coronal과 유사하므로 T2 COR은 삭제)',
        'MSK Dynamic (2026.12 — 장찬순): Extremity Soft Tissue Mass · Bone Mass는 1, 2, 3번방 모두 저장된 "MSK Dynamic" 폴더에서 병변 크기에 맞춰 FOV 360 / 200 / 150 Dynamic(7-1min)을 추가 스캔! (단, PS 성형외과 처방 Skin Mass는 Dynamic 제외)',
        '[전문지식 — MSK DCE-MRI] Dynamic 조영증강 곡선(Time-Intensity Curve)은 연부조직·골 종양의 조기 조영증강 속도와 Washout 패턴을 분석해 양성·악성 감별, 괴사 부위 제외 및 조직검사(Biopsy) 표적 부위 결정에 핵심 역할을 합니다.',
        'Lower leg는 한쪽만 검사하되 관절(Joint)은 무조건 포함하고 병변 가까운 쪽까지 Coverage 확보'
      ],
      pacsRule: [
        '[Extremity PACS 넘길 때] 두번째 Scout → T2 DIXON COR(opp, in, F, W) → T1 COR → T2 DIXON AX(opp, in, F, W) → T2 AX → T1 AX → T2 DIXON SAG(opp, in, F, W) → (Mass 시 DWI · MSK Dynamic) → CE: COR / AX / SAG'
      ],
      updates2026: [
        '🆕 [2026.12 MSK Dynamic 추가 — 장찬순] Extremity Soft Tissue Mass · Bone Mass는 반드시 Dynamic 추가 검사! (1, 2, 3번방 모두 Hospital → MSK Dynamic 폴더에 FOV 360 / 200 / 150 세팅 완료 · ※ PS 처방 Skin Mass는 생략 가능)',
        '🚨 [고성혜 교수님 지침 1 — 피부과·성형외과·혈액종양내과 처방] 관절 루틴(knee, foot, hand)으로 검사하지 말고 반드시 "Extremity Mass"로 처방 받아 Mass 위주로 검사하고 Marker도 꼭 붙여주세요!',
        '🚨 [고성혜 교수님 지침 2 — Marker 마킹 규칙] Extremity mass 검사 시 MARKER를 NON-CE에서는 "W 이미지"에 마킹하고, CE 영상에는 "모두" 마킹해주세요!',
        '🚨 [고성혜 교수님 지침 3 — Achieva/Elition 부위 설정] 아치바, 엘리션에서 Extremity 검사 시 ExamCard Properties 표시 부분에서 "Extremity"로 꼭 변경해주세요! (미변경 시 PACS에 HIP으로 잘못 표기됨)',
        '🚨 [Cellulitis 환자] 봉와직염(Cellulitis) 환자는 DWI 검사를 꼭 추가해주세요!'
      ],
      refImage: './refs/msk_dynamic_examcard.jpg',
      refImages: [
        { src: './refs/msk_dynamic_examcard.jpg', caption: 'Hospital → MSK Dynamic (FOV 360 / 200 / 150 Dynamic 7-1min) 콘솔 ExamCard' },
        { src: './refs/msk_dce_tic_diagram.svg', caption: 'MSK DCE-MRI 조영증강 곡선(TIC Type I·II·III) 양성/악성 감별 도해' },
        { src: './refs/achieva_extremity_setting.jpg', caption: 'Achieva/Elition Extremity 부위 설정 (HIP 오표기 방지)' }
      ],
      references: [
        {
          title: 'ESSR Consensus Guidelines: Dynamic Contrast-Enhanced MRI (DCE-MRI) in Musculoskeletal Soft-Tissue & Bone Tumors',
          journal: 'European Society of Musculoskeletal Radiology (ESSR) · PubMed 문헌',
          summary: '연부조직·골 종양의 조영증강 곡선(TIC) 및 Ktrans 분석을 통한 양성·악성 감별, 괴사 제외 조직검사 표적화, 수술 후 재발과 반흔 감별 표준 지침',
          url: 'https://pubmed.ncbi.nlm.nih.gov/?term=ESSR+soft+tissue+tumor+DCE+MRI'
        }
      ],
      notes: 'T2 COR 삭제, Soft/Bone Mass는 MSK Dynamic 추가(PS skin mass 제외), 마커 부착'
    },
    {
      id: 'shoulder-mri',
      name: 'Shoulder MRI (손바닥 위로! & AX→SAG→COR 순서 변경)',
      tag: '순서변경·중요',
      time: '20 Min',
      sequences: [
        'Survey Lt or Rt 선택 (본원 F/U 처방은: SHOULDER OS CO AX)',
        '1순위 스캔: AX (PD SPIR AX / [Post-op 시 T2 TSE AX 추가])',
        '2순위 스캔: SAG (PD SPIR SAG / [Post-op 시 T2 TSE SAG 추가])',
        '3순위 스캔: COR (PD SPIR COR / [Post-op 시 T2 TSE COR 추가] / T1 TSE COR)',
        '[노규철 교수님 Post-op LTT OP 소견 시] FOV와 Slice 늘려서 SCAPULA 다 포함 (12번방 프로토콜 저장됨)'
      ],
      easyGuide: [
        '★ 환자 손바닥 자세: 반드시 손바닥이 위로 향한 상태(외회전)에서 검사해야 Tendon이 펴져서 제대로 평가 가능! (손바닥이 아래로 향하면 꺾여서 나옴)',
        '호흡 유도: 복식 호흡 유도, 크게 쉬지 않게 안내',
        'Plane & Coverage: Coronal은 AC joint 포함, Axial은 전체 Scapula 포함. OBL Coronal은 극상근 line 따라 세팅하되 Sagittal 이미지에서도 Angle을 맞춰야 함(고성혜 교수님 요청). Sag는 자동 90도 세팅하되 근육 포함.',
        'PACS 표기 팁: Sagittal에서 F3 누르면 → Lt로 바뀜 / Rt Sagittal에서 Sagittal Flip horizontal 아이콘을 이용하여 LA로 바꿔준다.',
        '[전문서적 팁 — MRI in Practice] 극상근건(Supraspinatus tendon)이 주자장(B0)과 약 55° 각도를 이루면 짧은 TE(PD/T1)에서 인대 파열처럼 밝게 보이는 Magic Angle Artifact가 발생할 수 있으므로, 반드시 외회전(손바닥 위) 자세와 긴 TE(T2 FS) 비교로 감별합니다.'
      ],
      pacsRule: [
        '🚨 [스캔 및 PACS 순서 변경] 이제부터 Shoulder 검사는 [AX 다음에 SAG을 검사하고 COR 검사]하는 순서로 하며, PACS 순서도 동일하게 맞춥니다!',
        '🚨 [3D 리컨 지침] Shoulder 3D AX 리컨은 하지 않습니다 (X).'
      ],
      updates2026: [
        '🚨 [채수인 선생님 공지] ① 손바닥이 위로 향한 상태에서 검사 필수! ② 검사 및 PACS 순서는 AX → SAG → COR 통일!',
        '🚨 [고성혜 교수님 요청] Cor 검사 시 Axial뿐만 아니라 Sag 이미지에서도 Angle이 필요합니다!',
        '🚨 [노규철 교수님 LTT OP] Post-op shoulder 중 소견에 LTT OP 들어있으면 FOV와 Slice 개수를 늘려 Scapula를 다 포함해 검사 (12번방 저장됨). Shoulder pre-op 입원 후 검사는 새벽으로 잡지 말아주세요.'
      ],
      refImage: './refs/shoulder_cor_angle.jpg',
      notes: '손바닥 위로(외회전) 필수, AX→SAG→COR 순서, Sagittal에서도 Angle 적용, LTT OP 시 견갑골 포함'
    },
    {
      id: 'knee-mri',
      name: 'Knee MRI (성인 / 19세 미만 / Mass 추가)',
      tag: '슬관절 표준',
      time: '20 Min',
      sequences: [
        'Survey (Lt / Rt 선택 — 19세 미만은 반대쪽 Survey + 3D PD FS VISTA 추가)',
        '3D PD FS VISTA → Slim box 늘려서 맞춤 (영상 나오면 COR / AX / OBL 만들어준다)',
        'T2 TSE SAG → 먼저 plan',
        'T1 TSE SAG',
        'T2 TSE FS AX',
        'T2 TSE OBL → ACL(전방십자인대) 평행되게',
        'PD TSE COR → Medial & Lateral meniscus(반월판연골) 평행되게',
        '[Mass 또는 Meta 보이면 추가] DIFFUSION (b50_400_800) + GRE (T2W_GRE) 추가 검사!'
      ],
      easyGuide: [
        '해부학 커버리지: 비골두(Fibular head)와 내·외측 측부인대가 절대 안 잘리게 PLAN!',
        'COR PLAN: 삼각형으로 보이는 반월판연골(Meniscus)에 평행되게 맞추고 내외측 측부인대도 잘 보이게 설정',
        'Contrast(CE) 처방 시: 조영제 Dotarem 사용, AX CE / COR CE / SAG CE 모두 시행',
        '[전문서적 팁 — ESSR Knee Guideline] 슬관절을 약 10~15° 가볍게 외회전하고 ACL 주행에 맞춰 Oblique Sagittal을 설정하면 전방십자인대(ACL)의 대퇴골 부착부부터 경골 부착부까지 한 단면에 선명하게 묘출됩니다.'
      ],
      pacsRule: [
        'Survey, 3D PD FS VISTA (원본 + COR/AX/OBL 재구성), SAG/AX/OBL/COR 전송 (Mass 시 DWI + GRE 포함)'
      ],
      updates2026: [
        '🚨 [최대용 선생님 공지] Knee 처방에 mass 있을 시 DWI랑 GRE(T2W_GRE)를 추가로 검사해주세요!'
      ],
      refImage: './refs/knee_mass_examcard.jpg',
      notes: '비골두·측부인대 포함, ACL/Meniscus 평행 플랜, Mass 시 DWI + GRE 추가'
    },
    {
      id: 'ankle-foot-mri',
      name: 'Ankle & Foot (+ CE) 프로토콜 (아킬레스건 · 골절/인대)',
      tag: '최신개정·필수',
      time: '20~25 Min',
      sequences: [
        'Scout (Study description에 Rt or Lt 반드시 기입!)',
        'T1 SAG / T1 FS SAG (발가락은 2개 이상 포함, 세팅값은 건드리지 말 것)',
        'T2 FS AX / T1 AX / T2 AX (Oversampling 치고 안 들어오게 잘 보고 Saturation band 확인)',
        '[Skyra 장비에서 Ankle 검사 시 필수] PD FS AX 추가 검사!',
        'T2 COR / T1 COR / FS COR (Slice thickness 2mm까지 줄여도 무방)',
        '[Mass 있으면 추가] T2_mD2D_COR + Diffusion 추가 촬영!',
        '[CE 처방 시 (주입 3분 후 스캔)] T1 SAG CE → T1 AX CE → T1 COR CE (Phase 방향: R→L 뒷꿈치 쪽, Oversampling 조절)'
      ],
      easyGuide: [
        'Lisfranc joint injury 소견 잘 보기, Foot T1 COR CE는 Phase 방향을 R→L(뒷꿈치 쪽)로 설정',
        '★ 아킬레스건 SAG 플랜(고성혜 교수님 요청): AX까지 잘 맞춰서 아킬레스건이 끝까지 쭉 한 장에 나오도록 플랜!',
        '★ Ankle 장비 배정: 골절(fracture), 인대(ligament) 봐야 하는 환자는 Philips 장비에서 검사하고, 부득이하게 Skyra에서 검사할 경우 PD FS AX를 추가로 검사!'
      ],
      pacsRule: [
        'Rt/Lt 기입 확인 후 전 시퀀스 전송 (감염 제외한 Ankle fracture/pain은 3D 이미지에서 하나 더 recon 진행 — OS 요청사항)'
      ],
      updates2026: [
        '🚨 [Ankle 4대 필수 지침] ① Fracture/Ligament는 Philips 우선 배정 ② Skyra에서 Ankle 검사 시 무조건 "PD FS AX" 추가! ③ 아킬레스건 SAG는 한 장에 끝까지 나오게 AX 맞춰 플랜(고성혜 교수님) ④ 감염 제외 Ankle 골절/통증은 3D에서 하나 더 Recon(OS 요청)'
      ],
      refImage: './refs/ankle_achilles_plan.jpg',
      notes: 'Rt/Lt 필수 기입, Skyra Ankle 시 PD FS AX 추가, 아킬레스건 전장 한 장 플랜'
    },
    {
      id: 'elbow-wrist-mri',
      name: 'Elbow & Wrist MRI (상지 관절)',
      tag: '상지·3D리컨',
      time: '15~20 Min',
      sequences: [
        '[Elbow] Survey 촬영 (두번째 Survey까지 확실하게, Rt/Lt 마킹, Head or Feet First)',
        '[Elbow 기준점] Epicondyle (상과) 기준으로 맞춤',
        '[Elbow 3D] Elbow 3D AX만 검사 → 리컨 SAG, COR 생성 (joint calcification만 확인하면 돼서 범위 늘리지 않아도 됨)',
        '[Elbow 신경 평가] 소견에 Neuropathy 나면 → 3D Nerve View (VENC-3) 추가!',
        '[Wrist] 병변이 모호할 경우 Coronal 위로 올려 먼저 검사해서 병소를 찾아야 함 (Coronal SPIR에서 잘 보임)',
        '[Wrist Mass 의심 시] Mass 보이면 Diffusion 검사 추가 (애매하면 일단 찍고 안 넘겨도 됨)'
      ],
      easyGuide: [
        'Elbow: 3D AX만 검사하고 SAG, COR를 리컨한다.',
        'Wrist: 영상 넘길 때는 두번째 스카우트인 Survey 2로 넘기기!'
      ],
      pacsRule: [
        'Elbow: Rt/Lt 마킹 + 3D AX 및 SAG/COR 리컨 전송 | Wrist: Survey 2로 전송'
      ],
      updates2026: [
        '🚨 [이기현 선생님 공지] Shoulder 3D AX 리컨은 X, Elbow는 3D AX만 검사해주시고 리컨 SAG, COR 해주세요!'
      ],
      notes: 'Elbow Epicondyle 기준 & 3D AX→SAG/COR 리컨, Wrist는 Survey 2로 전송'
    }
  ]
};
