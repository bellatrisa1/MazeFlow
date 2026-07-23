export interface ThemeColors {
  background: string;
  tileFill: string;
  tileBorder: string;
  pathColor: string;
  startColor: string;
  finishColor: string;
  gridLine: string;
  shadowColor: string;
}

export const SpringGarden: ThemeColors = {
  background: '#F5F0EB', // молочный
  tileFill: 'rgba(255,255,255,0.7)',
  tileBorder: 'rgba(144, 190, 144, 0.5)',
  pathColor: '#7BA87B', // мята
  startColor: '#B8D4B8',
  finishColor: '#F0C8A0',
  gridLine: 'rgba(144, 190, 144, 0.3)',
  shadowColor: 'rgba(144, 190, 144, 0.2)',
};

export const Sakura: ThemeColors = {
  background: '#FBF0F0', // кремово-розовый
  tileFill: 'rgba(255,255,255,0.8)',
  tileBorder: 'rgba(219, 168, 177, 0.5)',
  pathColor: '#D4A0A0', // пудрово-розовый
  startColor: '#E8C8C8',
  finishColor: '#C8A0A0',
  gridLine: 'rgba(219, 168, 177, 0.3)',
  shadowColor: 'rgba(219, 168, 177, 0.2)',
};
