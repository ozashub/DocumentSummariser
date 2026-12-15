import test from 'node:test';
import assert from 'node:assert/strict';
import { InlineText } from './inlineText.ts';

test('bold, highlight and colours become their tags', () => {
  assert.equal(
    InlineText.render('a **b** c'),
    'a <strong class="em-key">b</strong> c',
  );
  assert.equal(InlineText.render('==key=='), '<span class="mark">key</span>');
  assert.equal(
    InlineText.render('{good|safe} {warn|risk}'),
    '<span class="em-good">safe</span> <span class="em-warn">risk</span>',
  );
});

test('markers sit next to plain text and each other', () => {
  assert.equal(
    InlineText.render('**one** and **two**, then ==three=='),
    '<strong class="em-key">one</strong> and <strong class="em-key">two</strong>, then <span class="mark">three</span>',
  );
});

test('HTML in the text stays escaped, also inside markers', () => {
  assert.equal(
    InlineText.render('**<script>x</script>**'),
    '<strong class="em-key">&lt;script&gt;x&lt;/script&gt;</strong>',
  );
  assert.equal(
    InlineText.render('{warn|<b>}'),
    '<span class="em-warn">&lt;b&gt;</span>',
  );
});

test('an unclosed or unknown marker is left as written', () => {
  assert.equal(InlineText.render('2 ** 3 and {blue|x}'), '2 ** 3 and {blue|x}');
  assert.equal(InlineText.render('**open'), '**open');
});

test('a marker does not run across a line break', () => {
  assert.equal(InlineText.render('**a\nb**'), '**a\nb**');
});
