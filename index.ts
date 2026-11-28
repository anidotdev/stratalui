// design system barrel — grouped by category

// ui
export { default as Accordion } from './components/ui/accordion';
export { default as Avatar } from './components/ui/avatar';
export { default as Button } from './components/ui/button';
export { default as ButtonGroup } from './components/ui/button-group';
export { default as Checkbox } from './components/ui/checkbox';
export { default as Chip } from './components/ui/chip';
export { default as CommandPalette } from './components/ui/command-palette';
export { openCommandPalette } from './components/ui/command-palette';
export type { PaletteFilter, PaletteItemInfo } from './components/ui/command-palette';
export { default as Composer } from './components/ui/composer';
export { default as Container } from './components/ui/container';
export { default as CountBadge } from './components/ui/count-badge';
export { default as Divider } from './components/ui/divider';
export { default as DropdownChip } from './components/ui/dropdown-chip';
export { default as FormField } from './components/ui/form-field';
export { default as Icon } from './components/ui/icon';
export { default as Input } from './components/ui/input';
export { default as Kbd } from './components/ui/kbd';
export { default as MenuItem } from './components/ui/menu-item';
export { default as Modal } from './components/ui/modal';
export { openDialog, registerDialog, bindDialog } from './components/ui/modal';
export { default as Popover } from './components/ui/popover';
export { default as Section } from './components/ui/section';
export { default as SelectChip } from './components/ui/select-chip';
export { default as Segmented } from './components/ui/segmented';
export { default as Select } from './components/ui/select';
export { default as Skeleton } from './components/ui/skeleton';
export { default as StatusBadge } from './components/ui/status-badge';
export { default as Switch } from './components/ui/switch';
export { default as Tabs } from './components/ui/tabs';
export { default as Textarea } from './components/ui/textarea';
export { default as Toast } from './components/ui/toast';
export { toast, ToastRegion } from './components/ui/toast';
export { default as Tooltip } from './components/ui/tooltip';
export { default as Spec } from './components/ui/spec';
// cards
export { default as CardStack } from './components/cards/card-stack';
export { default as ContentCard } from './components/cards/content-card';
export { default as FeatureCard } from './components/cards/feature-card';
export { default as HighlightCard } from './components/cards/highlight-card';
export { default as PagerDots } from './components/cards/pager-dots';
export { default as StatCard } from './components/cards/stat-card';
// ascii
export { default as AsciiAvatarArt } from './components/ascii/ascii-avatar-art';
export { default as AsciiBarChart } from './components/ascii/ascii-bar-chart';
export { default as AsciiBox } from './components/ascii/ascii-box';
export { default as AsciiCorners } from './components/ascii/ascii-corners';
export { default as AsciiDiagram } from './components/ascii/ascii-diagram';
export { default as AsciiDivider } from './components/ascii/ascii-divider';
export { default as AsciiField } from './components/ascii/ascii-field';
export { default as AsciiProgress } from './components/ascii/ascii-progress';
export { default as AsciiRain } from './components/ascii/ascii-rain';
export { default as AsciiSparkline } from './components/ascii/ascii-sparkline';
export { default as AsciiSpinner } from './components/ascii/ascii-spinner';
export { default as AsciiTable } from './components/ascii/ascii-table';
export { default as GlitchText } from './components/ascii/glitch-text';
// terminal
export { default as CommandList } from './components/terminal/command-list';
export { default as TerminalWindow } from './components/terminal/terminal-window';

// variants
export { buttonVariants } from './components/ui/button';
export { chipVariants } from './components/ui/chip';
export { buttonGroupVariants } from './components/ui/button-group';
export { dividerVariants } from './components/ui/divider';
export { skeletonVariants } from './components/ui/skeleton';
export { asciiSpinnerVariants } from './components/ascii/ascii-spinner';
export { asciiDividerVariants } from './components/ascii/ascii-divider';
export { asciiSparklineVariants } from './components/ascii/ascii-sparkline';

// lib
export { cn } from './lib/cn';
export * from './lib/ascii';
