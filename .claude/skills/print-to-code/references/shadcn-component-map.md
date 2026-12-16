# shadcn/ui Component Mapping Reference

Complete mapping of visual UI elements to shadcn/ui components.

## Buttons

| Visual | Component | Variant | Usage |
|--------|-----------|---------|-------|
| Solid primary button | `Button` | `default` | Main CTA |
| Outline button | `Button` | `outline` | Secondary action |
| Ghost/text button | `Button` | `ghost` | Tertiary action |
| Link-style button | `Button` | `link` | Inline link action |
| Destructive/red button | `Button` | `destructive` | Delete/remove |
| Icon-only button | `Button` | `outline` + `size="icon"` | Toolbar action |
| Small button | `Button` | + `size="sm"` | Compact UI |
| Large button | `Button` | + `size="lg"` | Hero CTA |

```tsx
import { Button } from "@/components/ui/button"

<Button variant="default" size="lg">Get Started</Button>
<Button variant="outline">Learn More</Button>
<Button variant="ghost" size="icon"><Icon /></Button>
```

## Cards

| Visual | Components | Usage |
|--------|------------|-------|
| Content card | `Card` > `CardHeader` > `CardTitle` + `CardDescription` > `CardContent` > `CardFooter` | Feature card, pricing card |
| Simple card | `Card` > `CardContent` | Stat card, metric |
| Card with action | Full card + `CardFooter` with `Button` | Interactive card |

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content here</CardContent>
  <CardFooter><Button>Action</Button></CardFooter>
</Card>
```

## Form Elements

| Visual | Component | Import |
|--------|-----------|--------|
| Text input | `Input` | `@/components/ui/input` |
| Textarea | `Textarea` | `@/components/ui/textarea` |
| Select/dropdown | `Select` > `SelectTrigger` > `SelectValue` + `SelectContent` > `SelectItem` | `@/components/ui/select` |
| Checkbox | `Checkbox` | `@/components/ui/checkbox` |
| Radio buttons | `RadioGroup` > `RadioGroupItem` | `@/components/ui/radio-group` |
| Toggle switch | `Switch` | `@/components/ui/switch` |
| Slider | `Slider` | `@/components/ui/slider` |
| Date picker | `Calendar` + `Popover` | `@/components/ui/calendar` |
| Form label | `Label` | `@/components/ui/label` |

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="you@example.com" />
</div>
```

## Navigation

| Visual | Component | Import |
|--------|-----------|--------|
| Top nav with dropdowns | `NavigationMenu` > `NavigationMenuList` > `NavigationMenuItem` > `NavigationMenuTrigger` + `NavigationMenuContent` | `@/components/ui/navigation-menu` |
| Breadcrumbs | `Breadcrumb` > `BreadcrumbList` > `BreadcrumbItem` > `BreadcrumbLink` + `BreadcrumbSeparator` | `@/components/ui/breadcrumb` |
| Tabs | `Tabs` > `TabsList` > `TabsTrigger` + `TabsContent` | `@/components/ui/tabs` |
| Command palette | `Command` > `CommandInput` + `CommandList` > `CommandGroup` > `CommandItem` | `@/components/ui/command` |

## Data Display

| Visual | Component | Import |
|--------|-----------|--------|
| Data table | `Table` > `TableHeader` > `TableRow` > `TableHead` + `TableBody` > `TableRow` > `TableCell` | `@/components/ui/table` |
| Badge/tag | `Badge` | `@/components/ui/badge` |
| Avatar | `Avatar` > `AvatarImage` + `AvatarFallback` | `@/components/ui/avatar` |
| Separator/divider | `Separator` | `@/components/ui/separator` |
| Skeleton loader | `Skeleton` | `@/components/ui/skeleton` |
| Progress bar | `Progress` | `@/components/ui/progress` |

## Overlays & Feedback

| Visual | Component | Import |
|--------|-----------|--------|
| Modal/dialog | `Dialog` > `DialogTrigger` + `DialogContent` > `DialogHeader` > `DialogTitle` + `DialogDescription` | `@/components/ui/dialog` |
| Side panel/drawer | `Sheet` > `SheetTrigger` + `SheetContent` > `SheetHeader` > `SheetTitle` | `@/components/ui/sheet` |
| Dropdown menu | `DropdownMenu` > `DropdownMenuTrigger` + `DropdownMenuContent` > `DropdownMenuItem` | `@/components/ui/dropdown-menu` |
| Toast notification | `toast()` via `sonner` | `@/components/ui/sonner` |
| Tooltip | `Tooltip` > `TooltipTrigger` + `TooltipContent` (wrap in `TooltipProvider`) | `@/components/ui/tooltip` |
| Alert banner | `Alert` > `AlertTitle` + `AlertDescription` | `@/components/ui/alert` |
| Popover | `Popover` > `PopoverTrigger` + `PopoverContent` | `@/components/ui/popover` |

## Layout

| Visual | Component | Import |
|--------|-----------|--------|
| Accordion/FAQ | `Accordion` > `AccordionItem` > `AccordionTrigger` + `AccordionContent` | `@/components/ui/accordion` |
| Collapsible section | `Collapsible` > `CollapsibleTrigger` + `CollapsibleContent` | `@/components/ui/collapsible` |
| Hover card | `HoverCard` > `HoverCardTrigger` + `HoverCardContent` | `@/components/ui/hover-card` |
| Scroll area | `ScrollArea` | `@/components/ui/scroll-area` |
| Resizable panels | `ResizablePanelGroup` > `ResizablePanel` + `ResizableHandle` | `@/components/ui/resizable` |

## Decision Rules

When choosing between components:

- **Clickable + navigates:** Use `Button variant="link"` or `<a>` tag
- **Clickable + action:** Use `Button`
- **Clickable + opens menu:** Use `DropdownMenu`
- **Clickable + opens content:** Use `Dialog` (modal) or `Sheet` (side)
- **Shows on hover:** Use `Tooltip` (short text) or `HoverCard` (rich content)
- **List of options to pick:** Use `Select` (single) or `Command` (searchable)
- **Yes/no toggle:** Use `Switch` (toggle) or `Checkbox` (form)
- **Multiple content views:** Use `Tabs`
- **Expandable sections:** Use `Accordion`
