// The words of the page. {name} is the widget's.
const github = 'https://github.com/lumatic2/fuel-light';

export const texts = {
  en: {
    title: '{name} | Claude Code and Codex limits on your Windows desktop',
    description: 'A small, free Windows widget that stays on top and shows how much of your Claude Code and Codex limits you have used, and when they reset.',
    h1: 'Your Claude and Codex limits, always in sight',
    lede: 'A small Windows widget that keeps your Claude Code and Codex limits above your other windows. You always see how much you have used, and when they reset.',
    download: 'Download for Windows',
    small: 'Free and open source · Windows 10, 11 · 4 MB',
    desktopLabel: 'The widget on a desktop',
    settingsTitle: '{name} settings',
    close: 'Close',
    tray: 'Show or hide the widget',
    caption: 'This is the real widget with sample numbers. The gear opens its settings.',
    features: [
      ['Usage in color', 'The numbers turn yellow when 70% is used and red at 90%.'],
      ['The account you are using', 'Switch accounts in Claude Code, Codex or Orca, and within seconds it shows the limits of that one.'],
      ['Only what you want to see', 'Switch every panel and bar on or off. It can also show what is left instead of what is used.'],
      ['CPU, RAM and GPU', 'Below the limits it shows how busy your PC is, and which program uses the most.']
    ],
    waysTitle: 'Other ways to install',
    wingetTitle: 'Install it with winget',
    wingetText: 'Paste this command into PowerShell. Then start {name} from the Start menu. New versions arrive in winget some days later.',
    agentTitle: 'Install it with Claude Code or Codex',
    agentText: 'Paste this into the chat, and the agent installs it for you.',
    prompt: 'Install {name} on this PC. The steps are here: https://widget.askewly.com/<wbr>install.md',
    copy: 'Copy',
    copied: 'Copied',
    steps: 'Read the steps',
    notesTitle: 'Before you install',
    notes: [
      ['Windows security warning', `The installer isn’t code-signed, so Windows may say “Windows protected your PC”. Choose <b>More info</b>, then <b>Run anyway</b>. <a href="${github}#from-the-command-line">GitHub can confirm</a> that the file was built from the public source code.`],
      ['How it uses your logins', 'It asks for your limits with the logins that Claude Code and Codex keep on your PC. The Claude login goes only to Anthropic, and the Codex login only to OpenAI. Nothing is sent to Askewly or collected.'],
      ['Unofficial', 'It isn’t a product of Anthropic or OpenAI. Askewly makes it, and neither company endorses it.']
    ],
    versions: 'All versions',
    license: 'MIT license'
  },
  ko: {
    title: '{name} | Claude Code와 Codex 한도를 보여 주는 Windows 위젯',
    description: 'Claude Code와 Codex 한도를 얼마나 썼는지, 언제 리셋되는지 화면 위에 늘 보여 주는 무료 Windows 위젯',
    h1: '사용 한도를 늘 보이도록',
    lede: 'Claude Code와 Codex 한도를 화면 위에 띄워 두는 작은 Windows 위젯입니다. 얼마나 썼는지, 언제 리셋되는지 바로 볼 수 있습니다.',
    download: 'Windows용 다운로드',
    small: '무료 오픈소스 · Windows 10, 11 · 4MB',
    desktopLabel: '바탕 화면에 떠 있는 위젯',
    settingsTitle: '{name} 설정',
    close: '닫기',
    tray: '위젯 보이기 또는 숨기기',
    caption: '예시 숫자를 넣은 실제 위젯입니다. 톱니바퀴를 누르면 설정이 열립니다.',
    features: [
      ['색으로 보는 사용량', '70%\u2060를 쓰면 숫자가 노란색, 90%\u2060를 쓰면 빨간색으로 바뀝니다.'],
      ['지금 쓰는 계정의 한도', 'Claude Code, Codex, Orca에서 계정을 바꾸면 몇 초 안에 그 계정의 한도로 바뀝니다.'],
      ['원하는 항목만 표시', '패널과 막대를 하나씩 켜고 끌 수 있습니다. 쓴 양 대신 남은 양을 표시할 수도 있습니다.'],
      ['CPU, 램, GPU 사용량', 'PC가 얼마나 바쁜지, 어떤 프로그램이 가장 많이 쓰는지 한도 아래에 함께 표시합니다.']
    ],
    waysTitle: '다른 설치 방법',
    wingetTitle: 'winget으로 설치하기',
    wingetText: 'PowerShell에 아래 명령을 붙여 넣으세요. 설치가 끝나면 시작 메뉴에서 {name}를 실행하세요. 새 버전은 winget에 며칠 늦게 올라옵니다.',
    agentTitle: 'Claude Code나 Codex로 설치하기',
    agentText: '대화창에 아래 문장을 붙여 넣으면 에이전트가 대신 설치합니다.',
    prompt: '이 PC에 {name} 설치해 줘. 방법은 여기 있어: https://widget.askewly.com/<wbr>install.md',
    copy: '복사',
    copied: '복사했습니다',
    steps: '설치 안내 보기',
    notesTitle: '설치하기 전에',
    notes: [
      ['Windows 보안 경고', `설치 파일에 서명이 없어서 ‘Windows의 PC 보호’ 창이 뜰 수 있습니다. <b>추가 정보</b>를 누른 뒤 <b>실행</b>을 누르면 설치가 시작됩니다. 공개된 소스로 만든 파일이 맞는지는 <a href="${github}#from-the-command-line">GitHub에서 확인</a>할 수 있습니다.`],
      ['로그인 정보 사용', 'Claude Code와 Codex가 PC에 저장한 로그인 정보로 한도를 조회합니다. Claude 로그인 정보는 Anthropic에만, Codex 로그인 정보는 OpenAI에만 보냅니다. 어스큐리로 보내거나 수집하는 정보는 없습니다.'],
      ['비공식 위젯', 'Anthropic이나 OpenAI의 제품이 아닙니다. 어스큐리가 만들었고, 두 회사가 보증하지 않습니다.']
    ],
    versions: '모든 버전',
    license: 'MIT 라이선스'
  }
};
