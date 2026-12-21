import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CANVAS_BLOCKS,
  CONCLUSIONS,
  CYL_BORDER_POINTS,
  CYL_PROVINCE_LINES,
  CYL_WIND_CLUSTERS,
  GANTT_PHASES,
  GANTT_TASKS,
  GANTT_TICKS,
  GANTT_TOTAL_DAYS,
  METHODOLOGIES,
  PROBLEMS,
  REVENUE_MIX,
  RISKS,
  SECTOR_KPIS,
  SECTOR_NODES,
  SLIDES_META,
  TEAM_PILLARS,
} from '../data/slidesData';
import { buildPresentationPptx } from './exportPptx';

test('deck contains exactly 13 slides with speaker notes on slides 1–11', () => {
  assert.equal(SLIDES_META.length, 13);
  for (const slide of SLIDES_META) {
    assert.ok(slide.title.length > 0);
    if (slide.id === 12 || slide.id === 13) {
      assert.equal(slide.speakerNotes, '', `Slide ${slide.id} speaker notes should be empty`);
    } else {
      assert.ok(slide.speakerNotes.length >= 40, `Slide ${slide.id} speaker notes too short`);
    }
  }
});

test('Business Model Canvas has all 9 blocks and revenue mix totals 100%', () => {
  assert.equal(Object.keys(CANVAS_BLOCKS).length, 9);
  const totalPct = REVENUE_MIX.reduce((acc, item) => acc + item.pct, 0);
  assert.equal(totalPct, 100);
});

test('Gantt schedule covers Jan 11 – Apr 30 (5 phases, 9 tasks) cleanly without invalid bounds', () => {
  assert.equal(GANTT_PHASES.length, 5);
  assert.equal(GANTT_TASKS.length, 9);
  assert.equal(GANTT_TICKS.length, 16);
  const minDay = Math.min(...GANTT_TASKS.map((t) => t.startDay));
  const maxDay = Math.max(...GANTT_TASKS.map((t) => t.endDay));
  assert.equal(minDay, 0);
  assert.equal(maxDay, GANTT_TOTAL_DAYS);
  for (const task of GANTT_TASKS) {
    assert.ok(task.startDay < task.endDay);
    assert.ok(task.startWeek <= task.endWeek);
  }
});

test('core collections match presentation structure counts', () => {
  assert.equal(SECTOR_KPIS.length, 3);
  assert.equal(SECTOR_NODES.length, 9);
  assert.equal(CYL_PROVINCE_LINES.length, 16);
  assert.equal(CYL_WIND_CLUSTERS.length, 5);
  assert.ok(CYL_BORDER_POINTS.split(' ').length >= 60);
  assert.equal(PROBLEMS.length, 4);
  assert.equal(METHODOLOGIES.length, 5);
  assert.equal(RISKS.length, 4);
  assert.equal(TEAM_PILLARS.length, 3);
  assert.equal(CONCLUSIONS.length, 3);
});

test('buildPresentationPptx generates a valid PPTX archive buffer with 13 slides and 3 native charts', async () => {
  const pres = await buildPresentationPptx(async () => null);
  const output = (await pres.write({ outputType: 'uint8array' })) as Uint8Array;
  assert.ok(output instanceof Uint8Array);
  assert.ok(output.byteLength > 20_000, `Unexpected small PPTX size: ${output.byteLength}`);
  // ZIP magic header PK\x03\x04
  assert.equal(output[0], 0x50);
  assert.equal(output[1], 0x4b);
  assert.equal(output[2], 0x03);
  assert.equal(output[3], 0x04);

  const textView = new TextDecoder('latin1').decode(output);
  assert.ok(textView.includes('ppt/slides/slide12.xml'), 'Missing slide12.xml (El equipo) in PPTX');
  assert.ok(textView.includes('ppt/slides/slide13.xml'), 'Missing slide13.xml (Cierre) in PPTX');
  assert.ok(textView.includes('ppt/charts/chart3.xml'), 'Missing chart3.xml (Gantt) in PPTX');
  assert.ok(textView.includes('ppt/notesSlides/notesSlide11.xml'), 'Missing speaker notes for slide 11 in PPTX');
  assert.ok(!textView.includes('Detrás de los drones'), 'Unexpected speaker notes text for slide 12 in PPTX');
  assert.ok(!textView.includes('En conclusión, Ventara ofrece'), 'Unexpected speaker notes text for slide 13 in PPTX');
  assert.ok(textView.includes('Outfit'), 'Expected Outfit display font in PPTX');
  assert.ok(textView.includes('Plus Jakarta Sans'), 'Expected Plus Jakarta Sans body font in PPTX');
  assert.ok(!textView.includes('Antes vs. Ventara'), 'Legacy Slide 05 panel should be replaced');
});
