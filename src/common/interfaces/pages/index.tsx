type LinkItem = { name: string; url: string; image: string; };
type ClaroSportsProps = { onLinkSelect: (url: string) => void; deselectLink: () => void; selectedLink: string | null; };

export type { LinkItem, ClaroSportsProps }