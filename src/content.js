const content = {
  brand: '청춘 티켓',
  navigationLabel: '주요 메뉴',
  decorativeMark: '✳',
  theme: {
    switchToDark: '다크 모드로 전환',
    switchToLight: '라이트 모드로 전환',
  },
  navigation: [
    { label: '불편함', href: '#problem' },
    { label: '서비스 소개', href: '#about' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '오픈 안내', href: '#waitlist' },
  ],
  hero: {
    eyebrow: '대학 축제 티켓팅 서비스',
    title: '기다림은 덜고,\n축제는 더 가까이',
    description: '대학 축제 공연 티켓을 한곳에서 확인하고 예매해 보세요.',
    action: '오픈 알림 신청하기',
    note: '청춘 티켓의 서비스 오픈 소식을 이메일로 받아보세요.',
    ticket: {
      label: 'FESTIVAL TICKET',
      title: '오늘의 기다림은\n무대 앞 설렘으로',
      detail: '대학 축제 공연',
      status: '곧 만나요',
    },
  },
  problem: {
    eyebrow: 'THE WAIT',
    title: '축제 공연을 앞에서 보려면,\n기다림이 길어지기도 해요',
    description:
      '별도 사전 예약 없이 공연 시작 전부터 약 2시간 동안 땡볕에서 줄을 서야 하는 불편이 있습니다.',
    cards: [
      {
        number: '01',
        title: '사전 예약 없이 줄 서기',
        description: '공연을 보기 위해 현장에서 기다려야 할 수 있어요.',
        icon: 'ticket',
      },
      {
        number: '02',
        title: '공연 전 약 2시간 대기',
        description: '공연이 시작되기 전부터 긴 시간을 기다리기도 해요.',
        icon: 'clock',
      },
      {
        number: '03',
        title: '땡볕 아래에서 기다리기',
        description: '원하는 자리에서 공연을 보려고 햇볕 아래 줄을 서야 할 수 있어요.',
        icon: 'sun',
      },
    ],
  },
  about: {
    eyebrow: 'MEET YOUTH TICKET',
    title: '대학 축제 공연 티켓,\n청춘 티켓에서',
    description:
      '청춘 티켓은 대학생을 위한 대학 축제 공연 티켓팅 서비스입니다.',
    cards: [
      {
        number: '01',
        title: '대학생을 위해',
        description: '대학생들의 축제 공연 관람을 위한 서비스예요.',
      },
      {
        number: '02',
        title: '대학 축제 공연을 한곳에서',
        description: '축제 공연 티켓 정보를 확인할 수 있도록 준비하고 있어요.',
      },
      {
        number: '03',
        title: '티켓 확인과 예매',
        description: '축제 공연 티켓을 확인하고 예매할 수 있는 서비스를 준비하고 있어요.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    description: '청춘 티켓에 대해 궁금한 점을 확인해 보세요.',
    items: [
      {
        question: '청춘 티켓은 어떤 서비스인가요?',
        answer:
          '대학생이 대학 축제 공연 티켓 정보를 확인하고 예매할 수 있도록 준비 중인 서비스예요.',
      },
      {
        question: '어떤 공연 티켓을 확인할 수 있나요?',
        answer:
          '대학 축제에서 진행되는 공연 티켓 정보를 한곳에서 확인하실 수 있도록 준비하고 있어요.',
      },
      {
        question: '티켓은 어떻게 예매하나요?',
        answer:
          '공연별 티켓 확인 및 예매 방법은 서비스 오픈 시 안내해 드릴게요.',
      },
    ],
  },
  waitlist: {
    eyebrow: 'COMING SOON',
    title: '청춘 티켓 오픈 소식을\n이메일로 받아보세요',
    description: '이메일 주소를 등록하고 청춘 티켓 오픈 소식을 기다려 보세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력해 주세요',
    submitLabel: '등록하기',
    countLabel: '이 브라우저에서 등록된 대기자: {count}명',
    storageNotice: '등록한 이메일은 이 브라우저에만 저장되며 서비스로 전송되지 않습니다.',
    error: '이메일 형식이 올바르지 않습니다. 다시 확인해 주세요.',
    done: '대기자 등록이 완료됐어요.',
    loadError: '등록된 대기자 정보를 불러오지 못했어요. 브라우저 저장 내용을 확인해 주세요.',
    storageError: '등록 내용을 저장하지 못했어요. 브라우저 저장 공간을 확인한 뒤 다시 시도해 주세요.',
  },
  final: {
    eyebrow: 'YOUR NEXT FESTIVAL',
    title: '이번 축제 공연,\n청춘 티켓과 함께 준비해요',
    description: '청춘 티켓의 오픈 알림을 신청하고 서비스 소식을 받아보세요.',
    action: '오픈 알림 신청하기',
  },
  footer: {
    tagline: '기다림은 덜고, 축제는 더 가까이.',
    copyright: '© 청춘 티켓',
  },
}

export default content
