// ============================================================================
// AbujhMAD UI kit — import everything from '$lib/ui'.
// Routes & patterns compose these views; they never write raw HTML or classes.
// ============================================================================

// layout
export { default as Box } from './layout/Box.svelte';
export { default as Stack } from './layout/Stack.svelte';
export { default as VStack } from './layout/VStack.svelte';
export { default as HStack } from './layout/HStack.svelte';
export { default as ZStack } from './layout/ZStack.svelte';
export { default as Spacer } from './layout/Spacer.svelte';
export { default as Grid } from './layout/Grid.svelte';
export { default as GridItem } from './layout/GridItem.svelte';
export { default as Container } from './layout/Container.svelte';
export { default as Section } from './layout/Section.svelte';
export { default as Marquee } from './layout/Marquee.svelte';
export { default as ScrollView } from './layout/ScrollView.svelte';
export { default as Divider } from './layout/Divider.svelte';
export { default as Show } from './layout/Show.svelte';

// content
export { default as Text } from './content/Text.svelte';
export { default as Icon } from './content/Icon.svelte';
export { default as Image } from './content/Image.svelte';
export { default as Logo } from './content/Logo.svelte';
export { default as Video } from './content/Video.svelte';
export { default as Badge } from './content/Badge.svelte';
export { default as Link } from './content/Link.svelte';
export { default as Illustration } from './content/Illustration.svelte';
export { default as FigureBand } from './content/FigureBand.svelte';

// controls
export { default as Button } from './controls/Button.svelte';
export { default as IconButton } from './controls/IconButton.svelte';

// form
export { default as Form } from './form/Form.svelte';
export { default as TextField } from './form/TextField.svelte';
export { default as Picker } from './form/Picker.svelte';
export { default as Checkbox } from './form/Checkbox.svelte';
export { default as ChoiceGroup } from './form/ChoiceGroup.svelte';
export { default as FormSection } from './form/FormSection.svelte';
export { default as StepProgress } from './form/StepProgress.svelte';

// feedback & presentation
export { default as Alert } from './feedback/Alert.svelte';
export { default as Disclosure } from './presentation/Disclosure.svelte';
export { default as Sheet } from './presentation/Sheet.svelte';
export { default as Dock } from './presentation/Dock.svelte';
export { default as PhotoGallery, type GalleryPhoto } from './presentation/PhotoGallery.svelte';

// system
export { default as Head } from './system/Head.svelte';
export { default as PaymentRedirect } from './system/PaymentRedirect.svelte';
export { theme, cycleTheme, type ThemePref } from './system/theme';

// types
export type { IconName } from './content/icons';
export type { FigureName } from './content/figures';
export type { Space, Responsive } from './tokens/scale';
export { default as LinkCard } from './controls/LinkCard.svelte';
