export type ThemeName = 'mantar' | 'gece' | 'turkuaz' | 'sonbahar' | 'dreamcore' | 'dark-academia'

export interface ThemeInfo {
  value: ThemeName
  label: string
  // Seçim panelindeki küçük önizleme: pano rengi ve iki not rengi
  preview: { board: string; notes: [string, string] }
}

export const THEMES: ThemeInfo[] = [
  { value: 'mantar', label: 'Mantar', preview: { board: '#c49565', notes: ['#fff27a', '#ffb3c7'] } },
  { value: 'gece', label: 'Gece', preview: { board: '#2b2e35', notes: ['#e9dc7a', '#9cc7e6'] } },
  { value: 'turkuaz', label: 'Turkuaz', preview: { board: '#2f8a86', notes: ['#fff4a8', '#ffc9b5'] } },
  { value: 'sonbahar', label: 'Sonbahar', preview: { board: '#9c6a3c', notes: ['#f2c14e', '#ef8d63'] } },
  { value: 'dreamcore', label: 'Dreamcore', preview: { board: '#e6dcff', notes: ['#ffd1ea', '#cfe6ff'] } },
  { value: 'dark-academia', label: 'Dark Academia', preview: { board: '#3a3026', notes: ['#efe3c8', '#c9d3b4'] } },
]
