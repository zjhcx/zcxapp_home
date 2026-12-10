export interface Project {
  name: string;
  description: string;
  url: string;
  tag?: string;
  year?: string;
}

/**
 * 在这里维护你的项目列表，保存后重新构建即可更新页面。
 */
export const projects: Project[] = [
  {
    name: 'Blog',
    description: '基于Fuwari二次开发的博客框架',
    url: 'https://zjh.li',
    tag: 'Web App',
    year: '2026',
  },
  {
    name: 'Extraspace',
    description: 'Wayland环境下的平板副屏工具',
    url: 'https://extraspace.zcx.app',
    tag: 'Tool',
    year: '2026',
  },
  {
    name: 'GitHub Cards',
    description: '将 GitHub 用户、组织、仓库、Release、Commit、PR 和 Issue 链接转换为简洁卡片',
    url: 'https://ghcard.zcx.app',
    tag: 'Web App',
    year: '2026',
  },
  {
    name: 'XR Animator',
    description: '基于浏览器的摄像头实时动作捕捉工具，识别身体姿态并映射到 3D 虚拟角色（美化网页版）',
    url: 'https://xra.zcx.app',
    tag: 'Web App',
    year: '2026',
  },
];
