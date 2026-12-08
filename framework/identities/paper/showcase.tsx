'use client';

import { useEffect, useState } from 'react';

import {
  Accordion,
  Avatar,
  Badge,
  Banner,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  Chip,
  DateField,
  Dialog,
  Divider,
  Drawer,
  EmptyState,
  ErrorState,
  Field,
  FileUpload,
  Input,
  Label,
  Menu,
  NotFound,
  Pagination,
  Progress,
  Radio,
  Range,
  Segmented,
  Select,
  Sheet,
  Skeleton,
  Spinner,
  StatCard,
  Stepper,
  SummaryCard,
  Switch,
  Table,
  Tabs,
  Textarea,
  TimeField,
  Timeline,
  Toast,
  Tooltip,
  type Column,
} from './index.ts';
import { Example, Grid, Section } from './parts.tsx';
import { BrandMark, UiIcon } from '@/lib/ui/icons';

interface RoundRow {
  readonly id: string;
  readonly name: string;
  readonly place: string;
  readonly weeks: number;
  readonly status: 'جاري' | 'قادم' | 'خلص';
}

const ROUNDS: readonly RoundRow[] = [
  { id: 'r1', name: 'الباطنة', place: 'مستشفى الجامعة', weeks: 12, status: 'جاري' },
  { id: 'r2', name: 'الجراحة', place: 'مستشفى التأمين', weeks: 12, status: 'قادم' },
  { id: 'r3', name: 'النساء والتوليد', place: 'مستشفى الجامعة', weeks: 12, status: 'خلص' },
];

const STATUS_TONE = { جاري: 'mint', قادم: 'schedule', خلص: 'neutral' } as const;

const COLOURS = [
  ['paper', 'سطح الشاشة والكارت'],
  ['desk', 'الكانفاس حوالين الفريم'],
  ['surface', 'الحقول وأرضية الدخول'],
  ['surface-sidebar', 'السايدبار'],
  ['ink', 'النص الأساسي'],
  ['ink-muted', 'النص الثانوي'],
  ['ink-faint', 'التلميح'],
  ['chip-ink', 'نص صامت على كارت ملوّن'],
  ['accent', 'العلامة واللمسة'],
  ['accent-strong', 'الأزرار وزر الإضافة'],
  ['ink-on-accent', 'النص فوق الكورال'],
  ['today', 'قسم اليوم'],
  ['round', 'قسم الراوند'],
  ['schedule', 'قسم الجداول'],
  ['clinical', 'قسم السريري'],
  ['plan', 'قسم الخطة'],
  ['paper-pink', 'قسم الورق'],
  ['hairline', 'الفاصل داخل الكارت'],
  ['card-border', 'حد الكارت'],
  ['track', 'مسار التقدم'],
] as const;

/**
 * The value under the swatch is read from the live token, not typed here: the
 * page has to tell the truth about the identity that is switched on, not the
 * one that was on when it was written.
 */
function Swatch({ name, use }: { readonly name: string; readonly use: string }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const read = getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`);
    setValue(read.trim().toUpperCase());
  }, [name]);

  return (
    <div className="overflow-hidden rounded-card border border-card-border bg-paper">
      <span
        className="block h-16 border-b border-hairline"
        style={{ background: `var(--color-${name})` }}
      />
      <span className="grid gap-0.5 p-3">
        <span className="text-caption font-bold">{name}</span>
        <span className="num text-caption text-ink-muted">{value}</span>
        <span className="text-caption text-ink-faint">{use}</span>
      </span>
    </div>
  );
}

const TYPES = [
  ['text-display', 'display', '40px', '800', 'عنوان الشاشة'],
  ['text-heading', 'heading', '27px', '700', 'عنوان القسم'],
  ['text-subheading', 'subheading', '14.5px', '700', 'عنوان كارت وزر'],
  ['text-body', 'body', '13px', '400', 'النص'],
  ['text-caption', 'caption', '13px', '400', 'سطر التفسير'],
] as const;

const SPACES = [8, 12, 16, 24, 32] as const;

const THEMES = [
  ['warm', 'ورق دافئ'],
  ['glass', 'داكن زجاجي'],
  ['neon', 'تقني نيون'],
  ['swiss', 'سويسري'],
] as const;

const CONTENTS = [
  ['tokens', 'الأساس'],
  ['buttons', 'أزرار'],
  ['fields', 'حقول'],
  ['choices', 'اختيارات'],
  ['display', 'بادجات وبيانات'],
  ['cards', 'كروت وإحصاءات'],
  ['table', 'جدول وترقيم'],
  ['nav', 'تنقل'],
  ['overlays', 'طبقات'],
  ['messages', 'رسائل وحالات'],
  ['content', 'أكورديون وتايم لاين'],
] as const;

export default function FrameworkPage() {
  const [dialog, setDialog] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [tab, setTab] = useState('current');
  const [segment, setSegment] = useState('week');
  const [sort, setSort] = useState<{ key: string; dir: 'asc' | 'desc' }>({ key: 'weeks', dir: 'desc' });
  const [openFaq, setOpenFaq] = useState<string | null>('one');
  const [chips, setChips] = useState<readonly string[]>(['جاري']);
  const [theme, setTheme] = useState('warm');

  function pickTheme(next: string): void {
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }

  const rows = [...ROUNDS].sort((a, b) => {
    if (sort.key !== 'weeks') {
      return 0;
    }
    return sort.dir === 'asc' ? a.weeks - b.weeks : b.weeks - a.weeks;
  });

  const columns: readonly Column<RoundRow>[] = [
    {
      key: 'name',
      header: 'الراوند',
      sortable: true,
      render: (row) => <span className="font-bold">{row.name}</span>,
    },
    {
      key: 'place',
      header: 'المكان',
      render: (row) => <span className="text-ink-muted">{row.place}</span>,
    },
    {
      key: 'weeks',
      header: 'أسابيع',
      sortable: true,
      align: 'end',
      render: (row) => <span className="num">{row.weeks}</span>,
    },
    {
      key: 'status',
      header: 'الحالة',
      render: (row) => <Badge tone={STATUS_TONE[row.status]}>{row.status}</Badge>,
    },
  ];

  return (
    <main className="mx-auto grid min-h-dvh max-w-[90rem] gap-10 bg-desk px-4 py-8 sm:px-8">
      <header className="grid gap-4">
        <div className="flex items-center gap-3">
          <span className="tile size-11 rounded-field bg-accent-strong text-ink-on-accent">
            <BrandMark className="size-6" />
          </span>
          <div className="grid">
            <span className="font-title text-heading font-extrabold">امتياز</span>
            <span className="text-caption text-ink-muted">الفريمورك · صفحة داخلية للمراجعة</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="mint">ديف</Badge>
          <Badge tone="neutral">Cairo وحده</Badge>
          <Badge tone="yellow">RTL أصلي</Badge>
          <Badge tone="coral">التوكنات من globals.css</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-caption text-ink-muted">الهوية:</span>
          {THEMES.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={theme === key}
              onClick={() => pickTheme(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <nav aria-label="محتويات الصفحة" className="flex flex-wrap gap-2">
          {CONTENTS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="chip">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <Section
        id="tokens"
        count="٢٠ توكن لون + مقاسات"
        title="الأساس"
        lead="كل قيمة هنا لها توكن في @theme جوه globals.css، ومفيش عنصر بيكتب قيمة بنفسه."
      >
        <Example title="العشرين لون" note="الاسم · القيمة · الاستعمال">
          <div className="grid w-full gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {COLOURS.map(([name, use]) => (
              <Swatch key={name} name={name} use={use} />
            ))}
          </div>
        </Example>

        <Grid>
          <Example title="المقاسات الطباعية" note="العيلة واحدة: Cairo">
            <div className="grid w-full gap-2">
              {TYPES.map(([className, name, size, weight, use]) => (
                <div key={name} className="flex items-baseline justify-between gap-2">
                  <span className={className}>امتياز</span>
                  <span className="num text-caption text-ink-muted">
                    {name} · {size} · {weight} · {use}
                  </span>
                </div>
              ))}
            </div>
          </Example>

          <Example title="المسافات والأنصاف والظل">
            <div className="grid w-full gap-3">
              <div className="grid gap-1">
                {SPACES.map((space) => (
                  <div key={space} className="flex items-center gap-2">
                    <span className="num w-8 text-caption text-ink-muted">{space}</span>
                    <span className="h-2 rounded-pill bg-ink" style={{ inlineSize: space * 4 }} />
                  </div>
                ))}
              </div>
              <div className="flex items-end gap-2">
                <span className="grid size-12 place-items-center rounded-field bg-paper text-caption">
                  14
                </span>
                <span className="grid size-12 place-items-center rounded-card bg-paper text-caption">
                  22
                </span>
                <span className="grid size-12 place-items-center rounded-sheet bg-paper text-caption">
                  32
                </span>
                <span className="grid h-12 w-20 place-items-center rounded-pill bg-paper text-caption">
                  999
                </span>
              </div>
              <div className="flex gap-2">
                <span className="grid h-12 flex-1 place-items-center rounded-card bg-paper text-caption shadow-card">
                  card
                </span>
                <span className="grid h-12 flex-1 place-items-center rounded-pill bg-paper text-caption shadow-pill">
                  pill
                </span>
                <span className="grid h-12 flex-1 place-items-center rounded-pill bg-accent-strong text-caption text-ink-on-accent shadow-fab">
                  fab
                </span>
              </div>
              <p className="text-caption text-ink-muted">
                الحركة: 280ms بمنحنى overshoot، وبتقف مع prefers-reduced-motion.
              </p>
            </div>
          </Example>
        </Grid>
      </Section>

      <Section
        id="buttons"
        count="٤ أنواع · ٢ مقاس · ٦ حالات"
        title="أزرار"
        lead="تلات تعبئات، مقاسين، أيقونة، وحالات التحميل والتعطيل والفوكس."
      >
        <Example
          title="Button"
          note="primary · quiet · plain · ghost"
          code={`<Button>حفظ الراوند</Button>
<Button variant="quiet">إلغاء</Button>
<Button variant="ghost" icon={<UiIcon name="plus" className="size-4" />}>إضافة</Button>`}
        >
          <Button>حفظ الراوند</Button>
          <Button variant="quiet">إلغاء</Button>
          <Button variant="plain">تخطي</Button>
          <Button variant="ghost">تفاصيل</Button>
        </Example>

        <Example title="بأيقونة، ومقاس صغير، وأيقونة لوحدها" note="54px و44px">
          <Button icon={<UiIcon name="plus" className="size-4" />}>إضافة نوبة</Button>
          <Button size="sm" variant="quiet" icon={<UiIcon name="sections" className="size-4" />}>
            الشهر
          </Button>
          <Button size="sm">صغير</Button>
          <Button iconOnly icon={<UiIcon name="search" className="size-4" />}>
            بحث
          </Button>
          <Button iconOnly variant="quiet" size="sm" icon={<UiIcon name="bell" className="size-4" />}>
            إشعارات
          </Button>
        </Example>

        <Example title="الحالات" note="hover · focus · loading · disabled">
          <Button>عادي</Button>
          <Button loading>بيحفظ</Button>
          <Button disabled>معطّل</Button>
          <Button variant="quiet" disabled>
            معطّل
          </Button>
          <Button variant="ghost" className="outline outline-2 outline-ink outline-offset-2">
            فوكس
          </Button>
        </Example>
      </Section>

      <Section
        id="fields"
        count="٧ عناصر"
        title="حقول"
        lead="كل حقل بياخد اسمه من Field، والخطأ بيكتب نفسه بالحبر مش بالكورال."
      >
        <Grid>
          <Example
            title="Input وLabel وField"
            code={`<Field label="اسم المستشفى" htmlFor="place" hint="زي ما هو مكتوب في التعاقد">
  <Input id="place" placeholder="مستشفى الجامعة" />
</Field>`}
          >
            <div className="grid w-full gap-4">
              <Field label="اسم المستشفى" htmlFor="place" hint="زي ما هو مكتوب في التعاقد">
                <Input id="place" placeholder="مستشفى الجامعة" />
              </Field>
              <Field label="القسم" htmlFor="dept">
                <Input id="dept" defaultValue="الباطنة" />
              </Field>
            </div>
          </Example>

          <Example
            title="حقل فيه خطأ"
            code={`<Field label="البريد" htmlFor="mail" error="صيغة البريد غير صحيحة">
  <Input id="mail" defaultValue="ahmed@" dir="ltr" />
</Field>`}
          >
            <div className="w-full">
              <Field label="البريد الإلكتروني" htmlFor="mail" error="صيغة البريد غير صحيحة">
                <Input id="mail" defaultValue="ahmed@" dir="ltr" />
              </Field>
            </div>
          </Example>

          <Example title="Textarea" code={`<Textarea id="note" rows={3} placeholder="ملاحظة عن النوبة" />`}>
            <div className="w-full">
              <Label htmlFor="note">ملاحظة</Label>
              <Textarea id="note" className="mt-2" placeholder="ملاحظة عن النوبة" />
            </div>
          </Example>

          <Example
            title="Select"
            note="السهم جوه الحقل، مش جنبه"
            code={`<Select id="hosp" defaultValue="u">
  <option value="u">مستشفى الجامعة</option>
  <option value="i">مستشفى التأمين</option>
</Select>`}
          >
            <div className="w-full">
              <Select id="hosp" defaultValue="u" aria-label="المستشفى">
                <option value="u">مستشفى الجامعة</option>
                <option value="i">مستشفى التأمين</option>
              </Select>
            </div>
          </Example>

          <Example title="تاريخ ووقت" note="منتقي المتصفح، بنفس ورق الحقل">
            <div className="grid w-full gap-3">
              <Label htmlFor="d">التاريخ</Label>
              <DateField id="d" defaultValue="2026-12-08" />
              <Label htmlFor="t">الساعة</Label>
              <TimeField id="t" defaultValue="19:30" />
            </div>
          </Example>

          <Example
            title="Range"
            code={`<Range id="r" label="ساعات النوبة" min={6} max={24} defaultValue={12} valueText="12 ساعة" />`}
          >
            <div className="w-full">
              <Range
                id="r"
                label="ساعات النوبة"
                min={6}
                max={24}
                defaultValue={12}
                valueText="12 ساعة"
              />
            </div>
          </Example>

          <Example title="رفع ملف" note="المنطقة كلها label، فالكيبورد بيوصلها">
            <div className="w-full">
              <FileUpload
                id="up"
                hint="PDF أو صورة، لحد 10 ميجا"
                files={[
                  { name: 'شهادة-الامتياز.pdf', size: '1.2 ميجا', progress: 100 },
                  { name: 'تقرير-الراوند.pdf', size: '840 كيلو', progress: 62 },
                ]}
              />
            </div>
          </Example>

          <Example title="حقل معطّل">
            <div className="w-full">
              <Field label="رقم التسجيل" htmlFor="reg">
                <Input id="reg" defaultValue="مقفول بعد الاعتماد" disabled />
              </Field>
            </div>
          </Example>
        </Grid>
      </Section>

      <Section
        id="choices"
        count="٣ عناصر"
        title="اختيارات"
        lead="التشيك والراديو دواير بلغة الهوية، والسويتش تشيك بوكس حقيقي بشكل مسار."
      >
        <Grid>
          <Example title="Checkbox" code={`<Checkbox defaultChecked>وصلت في الميعاد</Checkbox>`}>
            <div className="grid gap-3">
              <Checkbox defaultChecked>وصلت في الميعاد</Checkbox>
              <Checkbox>النوبة ليلية</Checkbox>
              <Checkbox disabled>مش متاح</Checkbox>
            </div>
          </Example>
          <Example title="Radio" code={`<Radio name="shift" defaultChecked>صباحي</Radio>`}>
            <div className="grid gap-3">
              <Radio name="shift" defaultChecked>
                صباحي
              </Radio>
              <Radio name="shift">مسائي</Radio>
              <Radio name="shift" disabled>
                ليلي (مقفول)
              </Radio>
            </div>
          </Example>
          <Example title="Switch" code={`<Switch label="أفتكرني" defaultChecked />`}>
            <div className="grid gap-3">
              <Switch label="أفتكرني" defaultChecked readOnly />
              <Switch label="تنبيه قبل النوبة" readOnly />
              <Switch label="مقفول" disabled readOnly />
            </div>
          </Example>
        </Grid>
      </Section>

      <Section id="display"
        count="٨ عناصر" title="بادجات وبيانات" lead="حاجات صغيرة بتقعد جنب العنوان أو تحت الرقم.">
        <Example title="Badge" note="تمانية ألوان من الهوية">
          <Badge>عادي</Badge>
          <Badge tone="mint">جاري</Badge>
          <Badge tone="yellow">قريب</Badge>
          <Badge tone="coral">عاجل</Badge>
          <Badge tone="schedule">مجدول</Badge>
          <Badge tone="clinical">سريري</Badge>
          <Badge tone="plan">خطة</Badge>
          <Badge tone="paper">ورق</Badge>
        </Example>

        <Example title="Chip" note="فلتر بيتضغط، والعدّاد جواه">
          {['جاري', 'قادم', 'خلص'].map((label) => (
            <Chip
              key={label}
              pressed={chips.includes(label)}
              count={label === 'جاري' ? 3 : label === 'قادم' ? 2 : 5}
              onToggle={() =>
                setChips((now) =>
                  now.includes(label) ? now.filter((one) => one !== label) : [...now, label],
                )
              }
            >
              {label}
            </Chip>
          ))}
        </Example>

        <Grid cols={3}>
          <Example title="Avatar">
            <div className="flex items-center gap-3">
              <Avatar size="sm">أح</Avatar>
              <Avatar tone="round">م</Avatar>
              <Avatar tone="paper" size="lg" label="صاحب الحساب">
                أ
              </Avatar>
            </div>
          </Example>
          <Example title="Progress">
            <div className="grid w-full gap-3">
              <Progress value={68} label="الراوند الحالي" />
              <Progress value={32} tone="round" label="اللوجبوك" />
            </div>
          </Example>
          <Example title="Spinner وSkeleton">
            <div className="grid w-full gap-3">
              <div className="flex items-center gap-3">
                <Spinner />
                <Spinner className="text-accent-strong" />
              </div>
              <Skeleton shape="line" className="w-2/3" />
              <Skeleton shape="line" className="w-1/2" />
            </div>
          </Example>
        </Grid>

        <Grid>
          <Example title="Tooltip" note="بيظهر بالهوفر وبالفوكس">
            <Tooltip label="بيضيف نوبة على اليوم المفتوح">
              <Button variant="quiet" icon={<UiIcon name="plus" className="size-4" />}>
                نوبة
              </Button>
            </Tooltip>
          </Example>
          <Example title="Divider">
            <div className="grid w-full gap-3">
              <Divider />
              <Divider label="أو" />
            </div>
          </Example>
        </Grid>
      </Section>

      <Section
        id="cards"
        count="٤ عناصر"
        title="كروت وإحصاءات"
        lead="الورقة هي السطح، والفصل بينها وبين الأرضية بالظل. الكارت الملوّن بياخد حرفه بدرجته الأغمق."
      >
        <Grid cols={3}>
          <Card className="grid gap-2">
            <span className="text-caption text-ink-muted">كارت أبيض</span>
            <span className="num text-heading">12</span>
            <span className="text-caption text-ink-muted">أسبوع</span>
          </Card>
          <Card tone="round" className="grid gap-2">
            <span className="text-caption text-ink-muted">كارت ملوّن</span>
            <span className="num text-heading">4</span>
            <span className="text-caption text-ink-muted">راوندات</span>
          </Card>
          <Card tone="cream" className="grid gap-2">
            <span className="text-caption text-ink-muted">كارت كريمي</span>
            <span className="num text-heading">3</span>
            <span className="text-caption text-ink-muted">ملفات</span>
          </Card>
        </Grid>

        <Grid cols={3}>
          <StatCard
            label="نوبات الشهر"
            value="6"
            caption="من 6 مطلوبة"
            tone="today"
            icon={<UiIcon name="sections" className="size-4" />}
            badge={<Badge tone="mint">مكتمل</Badge>}
          />
          <StatCard label="ساعات النوبة" value="72" caption="12 ساعة للنوبة" tone="schedule" />
          <StatCard label="اللوجبوك" value="48" caption="إجراء مسجّل" />
        </Grid>

        <Example title="SummaryCard" note="اللي التطبيق فهمه، مكتوب تاني في نظرة">
          <div className="w-full max-w-sm">
            <SummaryCard
              rows={[
                { label: 'الراوند', value: 'الباطنة' },
                { label: 'المستشفى', value: 'الجامعة' },
                { label: 'الأسابيع', value: '12' },
                { label: 'النوبات', value: '8 من 6', emphasis: 'over' },
              ]}
            />
          </div>
        </Example>
      </Section>

      <Section
        id="table"
        count="٢ + ترقيم"
        title="جدول وترقيم"
        lead="الفرز على زرار في رأس الخانة، والحالات جوه الجدول نفسه."
      >
        <Example
          title="Table"
          note="فرز · تحميل · فاضي"
          code={`<Table
  caption="الراوندات"
  columns={columns}
  rows={rows}
  rowKey={(row) => row.id}
  sort={sort}
  onSort={(key) => setSort((now) => ({ key, dir: now.dir === 'asc' ? 'desc' : 'asc' }))}
/>`}
        >
          <div className="w-full">
            <Table
              caption="الراوندات"
              columns={columns}
              rows={rows}
              rowKey={(row) => row.id}
              sort={sort}
              onSort={(key) =>
                setSort((now) => ({
                  key,
                  dir: now.key === key && now.dir === 'desc' ? 'asc' : 'desc',
                }))
              }
            />
          </div>
        </Example>

        <Grid>
          <Example title="وهو بيحمّل">
            <div className="w-full">
              <Table caption="تحميل" columns={columns} rows={[]} rowKey={(row) => row.id} loading />
            </div>
          </Example>
          <Example title="وهو فاضي">
            <div className="w-full">
              <Table
                caption="فاضي"
                columns={columns}
                rows={[]}
                rowKey={(row) => row.id}
                empty={
                  <EmptyState
                    title="مفيش راوندات لسه"
                    body="أول ما تضيف راوند هيظهر هنا بأسابيعه وحالته."
                    icon={<UiIcon name="empty" className="size-6" />}
                  />
                }
              />
            </div>
          </Example>
        </Grid>

        <Example title="Pagination" note="الصفحة الحالية حبر">
          <Pagination page={2} pages={6} />
        </Example>
      </Section>

      <Section id="nav"
        count="٤ عناصر" title="تنقل" lead="تبويبات ومقسّم ومسار وخطوات.">
        <Grid>
          <Example
            title="Tabs"
            code={`<Tabs label="أقسام الراوند" items={items} value={tab} onChange={setTab} />`}
          >
            <Tabs
              label="أقسام الراوند"
              items={[
                { key: 'current', label: 'الحالي' },
                { key: 'next', label: 'القادم' },
                { key: 'done', label: 'خلص', disabled: true },
              ]}
              value={tab}
              onChange={setTab}
            />
          </Example>
          <Example
            title="Segmented"
            code={`<Segmented label="المدى" items={items} value={segment} onChange={setSegment} />`}
          >
            <div className="w-full max-w-xs">
              <Segmented
                label="المدى"
                items={[
                  { key: 'day', label: 'يوم' },
                  { key: 'week', label: 'أسبوع' },
                  { key: 'month', label: 'شهر' },
                ]}
                value={segment}
                onChange={setSegment}
              />
            </div>
          </Example>
          <Example title="Breadcrumb">
            <Breadcrumb
              items={[
                { label: 'الرئيسية', href: '#tokens' },
                { label: 'الراوندات', href: '#tokens' },
                { label: 'الباطنة' },
              ]}
            />
          </Example>
          <Example title="Stepper">
            <div className="w-full">
              <Stepper
                label="خطوات الإعداد"
                current="two"
                steps={[
                  { key: 'one', label: 'الملف' },
                  { key: 'two', label: 'الراوند' },
                  { key: 'three', label: 'النوبات' },
                ]}
              />
            </div>
          </Example>
        </Grid>
      </Section>

      <Section id="overlays"
        count="٤ عناصر" title="طبقات" lead="كلها بتقفل بـ Escape، وكلها role=dialog مع aria-modal.">
        <Example title="Dialog · Sheet · Drawer · Menu" note="دوس على الزرار">
          <Button onClick={() => setDialog(true)}>مودال</Button>
          <Button variant="quiet" onClick={() => setSheet(true)}>
            شيت
          </Button>
          <Button variant="ghost" onClick={() => setDrawer(true)}>
            دراور
          </Button>
          <div className="relative">
            <Menu
              open
              label="أفعال الراوند"
              items={[
                { key: 'edit', label: 'تعديل الراوند' },
                { key: 'log', label: 'إضافة إجراء' },
                { key: 'end', label: 'قفل الراوند', disabled: true },
              ]}
            />
          </div>
        </Example>

        <Dialog
          open={dialog}
          title="تقفل الراوند؟"
          description="القفل بيمنع أي إضافة جديدة على الراوند ده."
          onClose={() => setDialog(false)}
          footer={
            <>
              <Button onClick={() => setDialog(false)}>أيوة، اقفله</Button>
              <Button variant="quiet" onClick={() => setDialog(false)}>
                رجوع
              </Button>
            </>
          }
        >
          <p className="mt-4 text-caption text-ink-muted">
            الإجراءات المسجّلة بتفضل زي ما هي، والمستشفى مش بيتغير.
          </p>
        </Dialog>

        <Sheet open={sheet} title="إضافة نوبة" onClose={() => setSheet(false)}>
          <div className="grid gap-4">
            <Field label="التاريخ" htmlFor="s-date">
              <DateField id="s-date" defaultValue="2026-12-09" />
            </Field>
            <Field label="المدة" htmlFor="s-len" hint="النوبة 12 ساعة">
              <Input id="s-len" defaultValue="12" />
            </Field>
            <Button onClick={() => setSheet(false)}>حفظ</Button>
          </div>
        </Sheet>

        <Drawer open={drawer} title="أقسامي" onClose={() => setDrawer(false)}>
          <div className="grid gap-2">
            {['الراوندات', 'اللوجبوك', 'النوبات', 'الحضور', 'المستشفيات'].map((label) => (
              <a key={label} href="#tokens" className="nav-item">
                <span className="tile" data-tone="quiet">
                  <UiIcon name="chevron" className="size-4" />
                </span>
                <span>{label}</span>
              </a>
            ))}
          </div>
        </Drawer>
      </Section>

      <Section
        id="messages"
        count="٥ عناصر"
        title="رسائل وحالات"
        lead="التوست بيلف من غير ما يوقف الشغل، والبانر بيقعد جوه الصفحة."
      >
        <div className="grid gap-3">
          <Toast title="اتحفظت النوبة" body="الخميس ١٠ ديسمبر، ٧:٣٠ م" tone="ok" />
          <Toast title="فيه نوبتين في نفس اليوم" body="راجع الجدول قبل ما تقفل الشهر" tone="warn" />
          <Toast title="الملف أكبر من ١٠ ميجا" body="اضغط الصورة وحاول تاني" tone="error" />
        </div>

        <Grid>
          <div className="grid gap-3">
            <Banner title="الراوند خلص خلاص" tone="info">
              الأسابيع الـ12 كملت، وتقدر تقفل الراوند من الإعدادات.
            </Banner>
            <Banner title="ناقص توقيع" tone="warn">
              إجراءين محتاجين توقيع المشرف.
            </Banner>
            <Banner title="مقدرناش نحفظ" tone="error">
              الاتصال اتقطع. اللي كتبته لسه هنا، جرّب تاني.
            </Banner>
          </div>
          <Example title="حالة فاضية وحالة غلط">
            <div className="grid w-full gap-4">
              <EmptyState
                title="مفيش ملفات لسه"
                body="ارفع شهادة الامتياز وأول ما تيجي هتلاقيها هنا."
                icon={<UiIcon name="empty" className="size-6" />}
                action={<Button size="sm">رفع ملف</Button>}
              />
              <Divider />
              <ErrorState
                title="الصفحة مفتحتش"
                body="حصلت مشكلة في القراءة. جرّب تحديث الصفحة."
                icon={<UiIcon name="alert" className="size-6" />}
                action={
                  <Button size="sm" variant="quiet">
                    تحديث
                  </Button>
                }
              />
            </div>
          </Example>
        </Grid>

        <Example title="صفحة ٤٠٤">
          <div className="w-full">
            <NotFound action={<Button size="sm">الرئيسية</Button>} />
          </div>
        </Example>
      </Section>

      <Section id="content"
        count="٢ عناصر" title="أكورديون وتايم لاين" lead="محتوى بيتفتح ومحتوى بيتحكي بالترتيب.">
        <Grid>
          <Example title="Accordion" note="واحد مفتوح في المرة">
            <div className="w-full">
              <Accordion
                items={[
                  {
                    key: 'one',
                    title: 'إزاي أضيف نوبة؟',
                    body: 'من زرار + في الشريط السفلي، اختار النوبة وحدد التاريخ والمدة.',
                  },
                  {
                    key: 'two',
                    title: 'إزاي أقفل الراوند؟',
                    body: 'من صفحة الراوند، آخر الشهر، والملخص بيتولد لوحده.',
                  },
                  {
                    key: 'three',
                    title: 'مين بيوقّع؟',
                    body: 'المشرف المسؤول عن القسم، والتوقيع بيتسجّل في اللوجبوك.',
                  },
                ]}
                openKey={openFaq}
                onToggle={(key) => setOpenFaq((now) => (now === key ? null : key))}
              />
            </div>
          </Example>

          <Example title="Timeline">
            <div className="w-full">
              <Timeline
                items={[
                  {
                    key: 't1',
                    title: 'بدأت الباطنة',
                    time: '١ سبتمبر',
                    body: 'مستشفى الجامعة',
                    tone: 'round',
                  },
                  {
                    key: 't2',
                    title: '٦ نوبات الشهر',
                    time: '٣٠ سبتمبر',
                    body: 'مكتملة',
                    tone: 'schedule',
                  },
                  {
                    key: 't3',
                    title: 'توقيع المشرف',
                    time: '٢ أكتوبر',
                    body: 'اتسجّل في اللوجبوك',
                    tone: 'plan',
                  },
                ]}
              />
            </div>
          </Example>
        </Grid>
      </Section>

      <footer className="flex items-center gap-2 border-t border-hairline pt-4 text-caption text-ink-muted">
        <UiIcon name="check" className="size-4" />
        كل عنصر هنا من مكتبة الهوية نفسها، وكل لون من توكناتها.
      </footer>
    </main>
  );
}
