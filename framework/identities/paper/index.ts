/**
 * The paper identity's library: every element it owns, in the two shelves the
 * framework is built on. A second identity is another folder next to this one,
 * with the same file names and the same exported names, so a page can ask for
 * `Button` without knowing which identity is on.
 */
export { Avatar, type AvatarProps, type AvatarSize, type AvatarTone } from './primitives/avatar.tsx';
export { Badge, type BadgeProps, type BadgeTone } from './primitives/badge.tsx';
export { Button, type ButtonProps, type ButtonSize, type ButtonVariant } from './primitives/button.tsx';
export { Card, type CardProps, type CardTone } from './primitives/card.tsx';
export { Checkbox, Radio, type ChoiceProps } from './primitives/checkbox.tsx';
export { ChoiceRow, type ChoiceRowProps } from './primitives/choice-row.tsx';
export { DateField, TimeField } from './primitives/date-time.tsx';
export { Divider, type DividerProps } from './primitives/divider.tsx';
export { Field, type FieldProps } from './primitives/field.tsx';
export { FileUpload, type FileUploadProps, type UploadedFile } from './primitives/file-upload.tsx';
export { Input, Select, Textarea, type InputProps } from './primitives/input.tsx';
export { Label } from './primitives/label.tsx';
export { Pill, type PillProps, type PillVariant } from './primitives/pill.tsx';
export { Progress, type ProgressProps, type ProgressTone } from './primitives/progress.tsx';
export { Range, type RangeProps } from './primitives/range.tsx';
export { Skeleton, type SkeletonProps } from './primitives/skeleton.tsx';
export { Spinner } from './primitives/spinner.tsx';
export { StepChips, type StepChipsProps } from './primitives/step-chips.tsx';
export { SummaryCard, type SummaryCardProps, type SummaryRow } from './primitives/summary-card.tsx';
export { Switch, type SwitchProps } from './primitives/switch.tsx';
export { Tooltip, type TooltipProps } from './primitives/tooltip.tsx';

export { Accordion, type AccordionItem, type AccordionProps } from './composites/accordion.tsx';
export { Banner, type BannerProps, type BannerTone } from './composites/banner.tsx';
export { Breadcrumb, type Crumb } from './composites/breadcrumb.tsx';
export { Chip, type ChipProps } from './composites/chip.tsx';
export { Dialog, type DialogProps } from './composites/dialog.tsx';
export { Drawer, type DrawerProps } from './composites/drawer.tsx';
export { Menu, type MenuItem, type MenuProps } from './composites/menu.tsx';
export { Pagination, type PaginationProps } from './composites/pagination.tsx';
export { Segmented, type SegmentItem, type SegmentedProps } from './composites/segmented.tsx';
export { Sheet, type SheetProps } from './composites/sheet.tsx';
export { EmptyState, ErrorState, NotFound, type StateProps } from './composites/state.tsx';
export { StatCard, type StatCardProps } from './composites/stat-card.tsx';
export { Stepper, type StepItem, type StepperProps } from './composites/stepper.tsx';
export { Table, type Column, type SortState, type TableProps } from './composites/table.tsx';
export { Tabs, type TabItem, type TabsProps } from './composites/tabs.tsx';
export { Timeline, type TimelineItem } from './composites/timeline.tsx';
export { Toast, ToastViewport, type ToastProps, type ToastTone } from './composites/toast.tsx';
