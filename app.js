// ─── Helpers ─────────────────────────────────────────────────────────────────
function uid() { return Math.random().toString(36).slice(2, 8); }

// ─── State ───────────────────────────────────────────────────────────────────
const state = {
  pattern: [
    { id: uid(), type: 'prefix' },
    { id: uid(), type: 'namespace' },
    { id: uid(), type: 'category' },
    { id: uid(), type: 'pattern' },
    { id: uid(), type: 'property' },
    { id: uid(), type: 'variant' },
    { id: uid(), type: 'level' },
    { id: uid(), type: 'state' },
  ],
  separator: '.',
  format: 'flat',
  tier: 'tier1',
};

const PREFIX = 'ds';

const SEGMENT_TYPES = ['prefix', 'namespace', 'category', 'pattern', 'property', 'variant', 'state', 'level'];

const SEGMENT_OPTIONS = {
  prefix:    ['ds', 'brand', 'sys', 'app'],
  namespace: ['base', 'semantic', 'component'],
  category:  ['color', 'size', 'typography', 'motion'],
  pattern:   ['controls', 'layout', 'navigation', 'feedback', 'overlay'],
  property:  ['background', 'text', 'border', 'shadow', 'radius', 'padding', 'label', 'blue', 'neutral', 'heading', 'body'],
  variant:   ['primary', 'secondary', 'danger', 'success', 'default', 'subtle', 'inverse', 'sm', 'md', 'xl', 'sans', 'mono', 'regular', 'bold'],
  state:     ['hover', 'active', 'idle', 'disabled', 'focus', 'selected'],
  level:     ['100', '200', '300', '400', '500', '600', '700', '900', '1', '2', '3', '4', '5', '6', '8', 'full'],
};

// Mutable sample values per preview row — user can swap via hover selectors
// Each prototype is an ordered array of {id, type, value, editable?}
// editable:false → auto-shown/hidden by pattern; no × or + before it
const previewSamples = {
  base: [
    { id: uid(), type:'prefix',    value:'ds',         editable:false },
    { id: uid(), type:'namespace', value:'base',       editable:false },
    { id: uid(), type:'category',  value:'color'  },
    { id: uid(), type:'property',  value:'blue'   },
    { id: uid(), type:'level',     value:'500'    },
  ],
  semantic: [
    { id: uid(), type:'prefix',    value:'ds',         editable:false },
    { id: uid(), type:'namespace', value:'semantic',   editable:false },
    { id: uid(), type:'category',  value:'color'       },
    { id: uid(), type:'property',  value:'background'  },
    { id: uid(), type:'variant',   value:'primary'     },
  ],
  component: [
    { id: uid(), type:'prefix',    value:'ds',         editable:false },
    { id: uid(), type:'namespace', value:'component',  editable:false },
    { id: uid(), type:'category',  value:'color'       },
    { id: uid(), type:'pattern',   value:'controls'    },
    { id: uid(), type:'property',  value:'background'  },
    { id: uid(), type:'variant',   value:'primary'     },
    { id: uid(), type:'state',     value:'hover'       },
  ],
};

function getActiveTypes(sampleKey) {
  const patternTypes = new Set(state.pattern.map(s => s.type));
  return new Set(
    previewSamples[sampleKey]
      .filter(item => item.editable !== false || patternTypes.has(item.type))
      .map(item => item.type)
  );
}

// ─── Token data ───────────────────────────────────────────────────────────────

const TIER1 = [
  // Color
  { namespace:'base', category:'color', property:'blue',    level:'400', $type:'color', $value:'#60A5FA' },
  { namespace:'base', category:'color', property:'blue',    level:'500', $type:'color', $value:'#3B82F6' },
  { namespace:'base', category:'color', property:'blue',    level:'600', $type:'color', $value:'#2563EB' },
  { namespace:'base', category:'color', property:'blue',    level:'700', $type:'color', $value:'#1D4ED8' },
  { namespace:'base', category:'color', property:'neutral', level:'0',   $type:'color', $value:'#FFFFFF' },
  { namespace:'base', category:'color', property:'neutral', level:'100', $type:'color', $value:'#F5F5F5' },
  { namespace:'base', category:'color', property:'neutral', level:'200', $type:'color', $value:'#E5E5E5' },
  { namespace:'base', category:'color', property:'neutral', level:'700', $type:'color', $value:'#404040' },
  { namespace:'base', category:'color', property:'neutral', level:'900', $type:'color', $value:'#171717' },
  { namespace:'base', category:'color', property:'red',     level:'500', $type:'color', $value:'#EF4444' },
  { namespace:'base', category:'color', property:'green',   level:'500', $type:'color', $value:'#22C55E' },
  // Size
  { namespace:'base', category:'size', level:'1', $type:'dimension', $value:'4px'  },
  { namespace:'base', category:'size', level:'2', $type:'dimension', $value:'8px'  },
  { namespace:'base', category:'size', level:'3', $type:'dimension', $value:'12px' },
  { namespace:'base', category:'size', level:'4', $type:'dimension', $value:'16px' },
  { namespace:'base', category:'size', level:'6', $type:'dimension', $value:'24px' },
  { namespace:'base', category:'size', level:'8', $type:'dimension', $value:'32px' },
  // Typography
  { namespace:'base', category:'typography', property:'family', variant:'sans', $type:'font-family', $value:['Inter', 'system-ui', 'sans-serif'] },
  { namespace:'base', category:'typography', property:'family', variant:'mono', $type:'font-family', $value:['JetBrains Mono', 'Fira Code', 'monospace'] },
  { namespace:'base', category:'typography', property:'size', level:'1', $type:'dimension', $value:'12px' },
  { namespace:'base', category:'typography', property:'size', level:'2', $type:'dimension', $value:'14px' },
  { namespace:'base', category:'typography', property:'size', level:'3', $type:'dimension', $value:'16px' },
  { namespace:'base', category:'typography', property:'size', level:'4', $type:'dimension', $value:'20px' },
  { namespace:'base', category:'typography', property:'size', level:'5', $type:'dimension', $value:'24px' },
  { namespace:'base', category:'typography', property:'size', level:'6', $type:'dimension', $value:'32px' },
  { namespace:'base', category:'typography', property:'weight', variant:'regular', $type:'font-weight', $value:400 },
  { namespace:'base', category:'typography', property:'weight', variant:'medium',  $type:'font-weight', $value:500 },
  { namespace:'base', category:'typography', property:'weight', variant:'bold',    $type:'font-weight', $value:700 },
  { namespace:'base', category:'typography', property:'leading', level:'1', $type:'number', $value:1.2 },
  { namespace:'base', category:'typography', property:'leading', level:'2', $type:'number', $value:1.5 },
  // Size — radius
  { namespace:'base', category:'size', property:'radius', level:'1',    $type:'dimension', $value:'2px'    },
  { namespace:'base', category:'size', property:'radius', level:'2',    $type:'dimension', $value:'4px'    },
  { namespace:'base', category:'size', property:'radius', level:'3',    $type:'dimension', $value:'8px'    },
  { namespace:'base', category:'size', property:'radius', level:'full', $type:'dimension', $value:'9999px' },
  // Motion
  { namespace:'base', category:'motion', property:'duration', variant:'fast',   $type:'duration',     $value:'100ms'      },
  { namespace:'base', category:'motion', property:'duration', variant:'normal', $type:'duration',     $value:'200ms'      },
  { namespace:'base', category:'motion', property:'duration', variant:'slow',   $type:'duration',     $value:'400ms'      },
  { namespace:'base', category:'motion', property:'easing',   variant:'standard', $type:'cubic-bezier', $value:[0.2,0,0,1] },
  { namespace:'base', category:'motion', property:'easing',   variant:'enter',    $type:'cubic-bezier', $value:[0,0,0.2,1] },
  { namespace:'base', category:'motion', property:'easing',   variant:'exit',     $type:'cubic-bezier', $value:[0.4,0,1,1] },
];

const TIER2 = [
  // Background
  { id:'t2-bg-default',  namespace:'semantic', category:'color', property:'background', variant:'default', $type:'color', $ref:{ namespace:'base', category:'color', property:'neutral', level:'0' } },
  { id:'t2-bg-subtle',   namespace:'semantic', category:'color', property:'background', variant:'subtle',  $type:'color', $ref:{ namespace:'base', category:'color', property:'neutral', level:'100' } },
  { id:'t2-bg-primary',  namespace:'semantic', category:'color', property:'background', variant:'primary', $type:'color', $ref:{ namespace:'base', category:'color', property:'blue', level:'500' } },
  { id:'t2-bg-danger',   namespace:'semantic', category:'color', property:'background', variant:'danger',  $type:'color', $ref:{ namespace:'base', category:'color', property:'red',  level:'500' } },
  // Text
  { id:'t2-text-primary',   namespace:'semantic', category:'color', property:'text', variant:'primary',   $type:'color', $ref:{ namespace:'base', category:'color', property:'neutral', level:'900' } },
  { id:'t2-text-secondary', namespace:'semantic', category:'color', property:'text', variant:'secondary', $type:'color', $ref:{ namespace:'base', category:'color', property:'neutral', level:'700' } },
  { id:'t2-text-inverse',   namespace:'semantic', category:'color', property:'text', variant:'inverse',   $type:'color', $ref:{ namespace:'base', category:'color', property:'neutral', level:'0'   } },
  // Border color
  { id:'t2-border-col-default', namespace:'semantic', category:'color', property:'border', variant:'default', $type:'color', $ref:{ namespace:'base', category:'color', property:'neutral', level:'200' } },
  { id:'t2-border-col-focus',   namespace:'semantic', category:'color', property:'border', variant:'focus',   $type:'color', $ref:{ namespace:'base', category:'color', property:'blue',    level:'500' } },
  // Size aliases
  { id:'t2-space-xs', namespace:'semantic', category:'size', variant:'xs', $type:'dimension', $ref:{ namespace:'base', category:'size', level:'1' } },
  { id:'t2-space-sm', namespace:'semantic', category:'size', variant:'sm', $type:'dimension', $ref:{ namespace:'base', category:'size', level:'2' } },
  { id:'t2-space-md', namespace:'semantic', category:'size', variant:'md', $type:'dimension', $ref:{ namespace:'base', category:'size', level:'4' } },
  { id:'t2-space-lg', namespace:'semantic', category:'size', variant:'lg', $type:'dimension', $ref:{ namespace:'base', category:'size', level:'6' } },
  { id:'t2-space-xl', namespace:'semantic', category:'size', variant:'xl', $type:'dimension', $ref:{ namespace:'base', category:'size', level:'8' } },
  // Typography
  { id:'t2-typo-h-xl', namespace:'semantic', category:'typography', property:'heading', variant:'xl', $type:'typography', $composite:{
    fontFamily:{ $ref:{ namespace:'base', category:'typography', property:'family',  variant:'sans'    }},
    fontSize:  { $ref:{ namespace:'base', category:'typography', property:'size',    level:'6'         }},
    fontWeight:{ $ref:{ namespace:'base', category:'typography', property:'weight',  variant:'bold'    }},
    lineHeight:{ $ref:{ namespace:'base', category:'typography', property:'leading', level:'1'         }},
  }},
  { id:'t2-typo-h-md', namespace:'semantic', category:'typography', property:'heading', variant:'md', $type:'typography', $composite:{
    fontFamily:{ $ref:{ namespace:'base', category:'typography', property:'family',  variant:'sans'    }},
    fontSize:  { $ref:{ namespace:'base', category:'typography', property:'size',    level:'4'         }},
    fontWeight:{ $ref:{ namespace:'base', category:'typography', property:'weight',  variant:'bold'    }},
    lineHeight:{ $ref:{ namespace:'base', category:'typography', property:'leading', level:'1'         }},
  }},
  { id:'t2-typo-b-md', namespace:'semantic', category:'typography', property:'body', variant:'md', $type:'typography', $composite:{
    fontFamily:{ $ref:{ namespace:'base', category:'typography', property:'family',  variant:'sans'    }},
    fontSize:  { $ref:{ namespace:'base', category:'typography', property:'size',    level:'3'         }},
    fontWeight:{ $ref:{ namespace:'base', category:'typography', property:'weight',  variant:'regular' }},
    lineHeight:{ $ref:{ namespace:'base', category:'typography', property:'leading', level:'2'         }},
  }},
  { id:'t2-typo-b-sm', namespace:'semantic', category:'typography', property:'body', variant:'sm', $type:'typography', $composite:{
    fontFamily:{ $ref:{ namespace:'base', category:'typography', property:'family',  variant:'sans'    }},
    fontSize:  { $ref:{ namespace:'base', category:'typography', property:'size',    level:'2'         }},
    fontWeight:{ $ref:{ namespace:'base', category:'typography', property:'weight',  variant:'regular' }},
    lineHeight:{ $ref:{ namespace:'base', category:'typography', property:'leading', level:'2'         }},
  }},
  // Shadow
  { id:'t2-shadow-sm', namespace:'semantic', category:'color', property:'shadow', variant:'sm', $type:'shadow', $composite:{ color:'#00000020', offsetX:'0px', offsetY:'1px', blur:'2px',  spread:'0px',  inset:false }},
  { id:'t2-shadow-md', namespace:'semantic', category:'color', property:'shadow', variant:'md', $type:'shadow', $composite:{ color:'#00000030', offsetX:'0px', offsetY:'4px', blur:'8px',  spread:'0px',  inset:false }},
  { id:'t2-shadow-lg', namespace:'semantic', category:'color', property:'shadow', variant:'lg', $type:'shadow', $composite:{ color:'#00000040', offsetX:'0px', offsetY:'8px', blur:'24px', spread:'-4px', inset:false }},
  // Border
  { id:'t2-border-default', namespace:'semantic', category:'color', property:'border', variant:'default', $type:'border', $composite:{
    color:{ $ref:{ id:'t2-border-col-default' }}, width:'1px', style:'solid',
  }},
  { id:'t2-border-focus', namespace:'semantic', category:'color', property:'border', variant:'focus', $type:'border', $composite:{
    color:{ $ref:{ id:'t2-border-col-focus' }}, width:'2px', style:'solid',
  }},
  // Motion — Transition
  { id:'t2-trans-default', namespace:'semantic', category:'motion', property:'transition', variant:'default', $type:'transition', $composite:{
    duration:      { $ref:{ namespace:'base', category:'motion', property:'duration', variant:'normal'   }},
    delay:         '0ms',
    timingFunction:{ $ref:{ namespace:'base', category:'motion', property:'easing',   variant:'standard' }},
  }},
  { id:'t2-trans-enter', namespace:'semantic', category:'motion', property:'transition', variant:'enter', $type:'transition', $composite:{
    duration:      { $ref:{ namespace:'base', category:'motion', property:'duration', variant:'fast'  }},
    delay:         '0ms',
    timingFunction:{ $ref:{ namespace:'base', category:'motion', property:'easing',   variant:'enter' }},
  }},
];

const TIER3 = [
  // Controls — Button
  { namespace:'component', pattern:'controls', property:'background', variant:'primary',               $type:'color',      $ref:{ id:'t2-bg-primary'   }},
  { namespace:'component', pattern:'controls', property:'background', variant:'primary', state:'hover', $type:'color',      $ref:{ namespace:'base', category:'color', property:'blue', level:'600' }},
  { namespace:'component', pattern:'controls', property:'text',       variant:'primary',               $type:'color',      $ref:{ id:'t2-text-inverse'  }},
  { namespace:'component', pattern:'controls', property:'border',     variant:'default',               $type:'border',     $ref:{ id:'t2-border-default'}},
  { namespace:'component', pattern:'controls', property:'radius',                                      $type:'dimension',  $ref:{ namespace:'base', category:'size', property:'radius', level:'2' }},
  { namespace:'component', pattern:'controls', property:'paddingX',   variant:'md',                    $type:'dimension',  $ref:{ id:'t2-space-md' }},
  { namespace:'component', pattern:'controls', property:'paddingY',   variant:'md',                    $type:'dimension',  $ref:{ id:'t2-space-sm' }},
  { namespace:'component', pattern:'controls', property:'label',      variant:'md',                    $type:'typography', $ref:{ id:'t2-typo-b-md' }},
  { namespace:'component', pattern:'controls', property:'transition',                                  $type:'transition', $ref:{ id:'t2-trans-default' }},
  // Controls — Input
  { namespace:'component', pattern:'controls', property:'inputBackground',                    $type:'color',      $ref:{ id:'t2-bg-default'       }},
  { namespace:'component', pattern:'controls', property:'inputText',                          $type:'color',      $ref:{ id:'t2-text-primary'     }},
  { namespace:'component', pattern:'controls', property:'inputBorder',  variant:'default',    $type:'border',     $ref:{ id:'t2-border-default'   }},
  { namespace:'component', pattern:'controls', property:'inputBorder',  variant:'focus',      $type:'border',     $ref:{ id:'t2-border-focus'     }},
  { namespace:'component', pattern:'controls', property:'inputLabel',                         $type:'typography', $ref:{ id:'t2-typo-b-md'        }},
  // Layout — Card
  { namespace:'component', pattern:'layout', property:'background',                     $type:'color',      $ref:{ id:'t2-bg-default'       }},
  { namespace:'component', pattern:'layout', property:'border',                         $type:'border',     $ref:{ id:'t2-border-default'   }},
  { namespace:'component', pattern:'layout', property:'shadow',                         $type:'shadow',     $ref:{ id:'t2-shadow-md'        }},
  { namespace:'component', pattern:'layout', property:'radius',                         $type:'dimension',  $ref:{ namespace:'base', category:'size', property:'radius', level:'3' }},
  { namespace:'component', pattern:'layout', property:'padding',                        $type:'dimension',  $ref:{ id:'t2-space-lg'         }},
  { namespace:'component', pattern:'layout', property:'title',                          $type:'typography', $ref:{ id:'t2-typo-h-md'        }},
  { namespace:'component', pattern:'layout', property:'body',                           $type:'typography', $ref:{ id:'t2-typo-b-md'        }},
];

// ─── Name building ────────────────────────────────────────────────────────────

function buildName(tokenData, sep) {
  sep = sep ?? state.separator;
  const full = { prefix: PREFIX, ...tokenData };
  return state.pattern
    .map(seg => full[seg.type])
    .filter(Boolean)
    .join(sep);
}

function resolveRef(ref) {
  const pool = [...TIER1, ...TIER2];
  if (ref.id) return pool.find(t => t.id === ref.id) || null;
  return pool.find(t =>
    Object.entries(ref).every(([k, v]) => t[k] === v)
  ) || null;
}

function refAlias(ref) {
  const token = resolveRef(ref);
  if (!token) return '?';
  return `{${buildName(token)}}`;
}

const COMPOSITE_FLAT_TYPES = {
  fontFamily:'font-family', fontSize:'dimension', fontWeight:'font-weight',
  lineHeight:'number', letterSpacing:'dimension',
  color:'color', offsetX:'dimension', offsetY:'dimension', blur:'dimension', spread:'dimension',
  width:'dimension', style:'stroke-style',
  duration:'duration', delay:'duration', timingFunction:'cubic-bezier',
};

const COMPOSITE_TYPES = new Set(['typography','shadow','border','transition']);

// ─── Scaffold helpers ─────────────────────────────────────────────────────────

function scaffoldStub(type) {
  return {
    'color':        '#000000',
    'dimension':    '0px',   // composite sub-values only; leaf tokens use $value/$unit split
    'font-family':  ['sans-serif'],
    'font-weight':  400,
    'number':       0,
    'duration':     '0ms',   // composite sub-values only
    'cubic-bezier': [0, 0, 1, 1],
    'stroke-style': 'solid',
    'string':       '',
    'boolean':      false,
  }[type] ?? null;
}

// Returns a full scaffold entry object. Dimension and duration tokens are split
// into $value (numeric) + $unit (string) at the leaf level.
function scaffoldLeaf(type) {
  if (type === 'dimension') {
    return { $value: 0, $unit: 'px', $type: 'dimension',
             $description: 'Replace with a numeric value; set $unit to px, rem, or em' };
  }
  if (type === 'duration') {
    return { $value: 0, $unit: 'ms', $type: 'duration',
             $description: 'Replace with a numeric value; set $unit to ms or s' };
  }
  const entry = { $value: scaffoldStub(type) ?? null, $type: type };
  const desc = scaffoldDesc(type);
  if (desc) entry.$description = desc;
  return entry;
}

function scaffoldDesc(type) {
  return {
    'color':        'Replace with your hex color value',
    'font-family':  'Replace with your typeface stack as an array',
    'font-weight':  'Replace with a numeric weight (100–900)',
    'number':       'Replace with a unitless number',
    'cubic-bezier': 'Replace with easing curve [x1, y1, x2, y2]',
  }[type] ?? null;
}

function buildScaffoldJSON(tokens) {
  const root = {};
  for (const token of tokens) {
    const segments = state.pattern
      .map(seg => ({ type: seg.type, val: ({ prefix: PREFIX, ...token })[seg.type] }))
      .filter(s => s.val)
      .map(s => s.val);
    if (!segments.length) continue;

    if (token.$composite) {
      if (state.format === 'composite') {
        const sv = {};
        for (const [prop, val] of Object.entries(token.$composite)) {
          if (val && val.$ref) sv[prop] = refAlias(val.$ref);
          else {
            const pt = COMPOSITE_FLAT_TYPES[prop] || 'string';
            sv[prop] = prop === 'inset' ? false : (scaffoldStub(pt) ?? val);
          }
        }
        const entry = { $value: sv, $type: token.$type };
        const desc = scaffoldDesc(token.$type);
        if (desc) entry.$description = 'Replace sub-values from your source';
        setDeep(root, segments, entry);
      } else {
        // Flat: each sub-prop becomes its own leaf node
        for (const [prop, val] of Object.entries(token.$composite)) {
          const pt = COMPOSITE_FLAT_TYPES[prop] || 'string';
          if (val && val.$ref) {
            setDeep(root, [...segments, prop], { $value: refAlias(val.$ref), $type: pt });
          } else if (prop === 'inset') {
            setDeep(root, [...segments, prop], { $value: false, $type: 'boolean' });
          } else {
            setDeep(root, [...segments, prop], scaffoldLeaf(pt));
          }
        }
      }
    } else if (token.$ref) {
      setDeep(root, segments, { $value: refAlias(token.$ref), $type: token.$type });
    } else {
      // Raw value → scaffold leaf (split $value/$unit for dimension/duration)
      setDeep(root, segments, scaffoldLeaf(token.$type));
    }
  }
  return root;
}

function generateAIPrompt() {
  const tierMap  = { tier1: TIER1, tier2: TIER2, tier3: TIER3 };
  const tierLabel = { tier1: 'Tier 1 — Primitives', tier2: 'Tier 2 — Semantics', tier3: 'Tier 3 — Components' };
  const scaffold = JSON.stringify(buildScaffoldJSON(tierMap[state.tier]), null, 2);
  const pattern  = state.pattern.map(s => s.type).join(` ${state.separator} `);
  return `You are a design token expert working with the W3C DTCG format.

I have a token scaffold for a design system using this naming pattern:
  ${pattern}
Separator: "${state.separator}"

Your task: populate the scaffold with real values from my design source.

Instructions:
1. Keep the exact JSON structure and key names unchanged.
2. In Tier 1 (primitives), replace each placeholder $value with the real value from the source.
3. Tiers 2 and 3 use {alias.path} references — only update them if Tier 1 key names change.
4. Follow the value formats in this scaffold exactly:
   - color        → "$value": "#RRGGBB" hex string
   - dimension    → "$value": 16, "$unit": "px"  (numeric value, unit as separate field; use px, rem, or em)
   - duration     → "$value": 200, "$unit": "ms" (numeric value, unit as separate field; use ms or s)
   - font-family  → "$value": ["Font Name", "fallback"] array of strings
   - font-weight  → "$value": 400 (number, not string)
   - number       → "$value": 1.5 (unitless float)
   - cubic-bezier → "$value": [0.2, 0, 0.2, 1] array of 4 numbers
5. Add sibling tokens for additional scale steps found in the source.
6. Remove tokens that do not apply to this design system.
7. Keep $description fields but update them to reflect the actual value's role.

If using Figma MCP: read colors, text styles, effects, and spacing from the Figma file.
If using a style guide or brand doc: match token names to documented values.
If using CSS/SCSS variables: map each variable to the token with the matching role.

--- SCAFFOLD (${tierLabel[state.tier]}) ---
${scaffold}`;
}

// ─── JSON generation ──────────────────────────────────────────────────────────

function setDeep(root, segments, value) {
  let node = root;
  for (let i = 0; i < segments.length - 1; i++) {
    const k = segments[i];
    if (node[k] === undefined) node[k] = {};
    else if (typeof node[k] !== 'object' || node[k].$value !== undefined) {
      // collision: a leaf exists — put it under a sub-key to avoid overwrite
      node[k] = {};
    }
    node = node[k];
  }
  const last = segments[segments.length - 1];
  if (node[last] === undefined || typeof node[last] !== 'object' || node[last].$value !== undefined) {
    node[last] = value;
  } else {
    // merge into existing object (flat composite expansion)
    Object.assign(node[last], value);
  }
}

function resolveComposite(composite) {
  const result = {};
  for (const [prop, val] of Object.entries(composite)) {
    result[prop] = (val && val.$ref) ? refAlias(val.$ref) : val;
  }
  return result;
}

function buildJSON(tokens) {
  const root = {};

  for (const token of tokens) {
    const segments = state.pattern
      .map(seg => ({ type: seg.type, val: ({ prefix: PREFIX, ...token })[seg.type] }))
      .filter(s => s.val)
      .map(s => s.val);

    if (!segments.length) continue;

    const isComposite = COMPOSITE_TYPES.has(token.$type);

    if (token.$composite) {
      // Tier 2 composite (shadow, border, transition, typography)
      if (state.format === 'composite') {
        setDeep(root, segments, {
          $value: resolveComposite(token.$composite),
          $type: token.$type,
        });
      } else {
        // Flat: each sub-prop becomes a child leaf
        for (const [prop, val] of Object.entries(token.$composite)) {
          const v = (val && val.$ref) ? refAlias(val.$ref) : val;
          setDeep(root, [...segments, prop], {
            $value: v,
            $type: COMPOSITE_FLAT_TYPES[prop] || 'string',
          });
        }
      }

    } else if (token.$ref && isComposite) {
      // Tier 3 reference to a composite tier-2 token
      const refToken = resolveRef(token.$ref);
      if (refToken && refToken.$composite) {
        if (state.format === 'composite') {
          setDeep(root, segments, {
            $value: resolveComposite(refToken.$composite),
            $type: refToken.$type,
          });
        } else {
          for (const [prop, val] of Object.entries(refToken.$composite)) {
            const v = (val && val.$ref) ? refAlias(val.$ref) : val;
            setDeep(root, [...segments, prop], {
              $value: v,
              $type: COMPOSITE_FLAT_TYPES[prop] || 'string',
            });
          }
        }
      } else {
        // ref to a non-composite token
        setDeep(root, segments, { $value: refAlias(token.$ref), $type: token.$type });
      }

    } else if (token.$ref) {
      // Simple scalar reference
      setDeep(root, segments, { $value: refAlias(token.$ref), $type: token.$type });

    } else {
      // Raw value (tier 1)
      setDeep(root, segments, { $value: token.$value, $type: token.$type });
    }
  }

  return root;
}

// ─── Syntax highlighting ──────────────────────────────────────────────────────

const DTCG_TYPE_SET = new Set([
  'color','dimension','font-family','font-weight','number','duration',
  'cubic-bezier','stroke-style','shadow','border','transition','typography',
  'string','boolean'
]);

function coloredValue(val) {
  const s = document.createElement('span');
  if (val === null) { s.className = 'jn'; s.textContent = 'null'; return s; }
  if (typeof val === 'boolean') { s.className = 'jn'; s.textContent = String(val); return s; }
  if (typeof val === 'number') { s.className = 'jn'; s.textContent = String(val); return s; }
  if (typeof val === 'string') {
    const q = `"${val}"`;
    if (val.startsWith('{')) { s.className = 'jref'; s.textContent = q; return s; }
    if (DTCG_TYPE_SET.has(val)) { s.className = 'jt'; s.textContent = q; return s; }
    s.className = 'js'; s.textContent = q; return s;
  }
  s.textContent = String(val); return s;
}

function coloredKey(key) {
  const s = document.createElement('span');
  s.className = 'jk';
  s.textContent = `"${key}": `;
  return s;
}

function punct(text) {
  const s = document.createElement('span');
  s.className = 'jp';
  s.textContent = text;
  return s;
}

const INDENT = 12; // px per depth level

const chevronDownSVG = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="2,3 5,7 8,3"/></svg>`;
const chevronRightSVG = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3,2 7,5 3,8"/></svg>`;

function makeLine(depth) {
  const line = document.createElement('div');
  line.className = 'jline';
  const gutter = document.createElement('span');
  gutter.className = 'jgutter';
  const text = document.createElement('span');
  text.className = 'jtext';
  text.style.paddingLeft = (8 + depth * INDENT) + 'px';
  line.appendChild(gutter);
  line.appendChild(text);
  return { line, gutter, text };
}

function buildJSONNode(value, key, depth, isLast) {
  const frag = document.createDocumentFragment();
  const isArr = Array.isArray(value);
  const isObj = value !== null && typeof value === 'object';

  // Primitive leaf
  if (!isObj) {
    const { line, text } = makeLine(depth);
    if (key !== null) text.appendChild(coloredKey(key));
    text.appendChild(coloredValue(value));
    if (!isLast) text.appendChild(document.createTextNode(','));
    frag.appendChild(line);
    return frag;
  }

  const entries = isArr ? value.map((v, i) => [i, v]) : Object.entries(value);
  const open = isArr ? '[' : '{';
  const close = isArr ? ']' : '}';

  // Scalar array → inline, no toggle
  if (isArr && entries.every(([, v]) => v === null || typeof v !== 'object')) {
    const { line, text } = makeLine(depth);
    if (key !== null) text.appendChild(coloredKey(key));
    text.appendChild(punct('['));
    entries.forEach(([, v], i) => {
      text.appendChild(coloredValue(v));
      if (i < entries.length - 1) text.appendChild(document.createTextNode(', '));
    });
    text.appendChild(punct(']'));
    if (!isLast) text.appendChild(document.createTextNode(','));
    frag.appendChild(line);
    return frag;
  }

  // Collapsible object/array
  const { line: openLine, gutter: openGutter, text: openText } = makeLine(depth);
  const toggle = document.createElement('button');
  toggle.className = 'jtoggle';
  toggle.setAttribute('aria-label', 'Collapse');
  toggle.innerHTML = chevronDownSVG;
  openGutter.appendChild(toggle);
  if (key !== null) openText.appendChild(coloredKey(key));
  openText.appendChild(punct(open));

  // Inline summary shown when collapsed
  const summary = document.createElement('span');
  summary.className = 'jcollapsed';
  summary.textContent = ` … ${entries.length} ${isArr ? 'items' : entries.length === 1 ? 'key' : 'keys'} `;
  const inlineClose = document.createElement('span');
  inlineClose.className = 'jp';
  inlineClose.textContent = close + (isLast ? '' : ',');
  summary.style.display = 'none';
  inlineClose.style.display = 'none';
  openText.appendChild(summary);
  openText.appendChild(inlineClose);
  frag.appendChild(openLine);

  const childrenWrap = document.createElement('div');
  childrenWrap.className = 'jchildren';
  entries.forEach(([k, v], i) => {
    childrenWrap.appendChild(buildJSONNode(v, isArr ? null : k, depth + 1, i === entries.length - 1));
  });
  frag.appendChild(childrenWrap);

  const { line: closeLine, text: closeText } = makeLine(depth);
  closeText.appendChild(punct(close));
  if (!isLast) closeText.appendChild(document.createTextNode(','));
  frag.appendChild(closeLine);

  let collapsed = false;
  toggle.addEventListener('click', () => {
    collapsed = !collapsed;
    childrenWrap.style.display = collapsed ? 'none' : '';
    closeLine.style.display = collapsed ? 'none' : '';
    summary.style.display = collapsed ? '' : 'none';
    inlineClose.style.display = collapsed ? '' : 'none';
    toggle.innerHTML = collapsed ? chevronRightSVG : chevronDownSVG;
    toggle.setAttribute('aria-label', collapsed ? 'Expand' : 'Collapse');
  });

  return frag;
}

function highlight(json) {
  const DTCG_TYPES = /^"(color|dimension|font-family|font-weight|number|duration|cubic-bezier|stroke-style|shadow|border|transition|typography|string|boolean)"$/;
  return json
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/("(?:\\.|[^"\\])*")\s*:/g, m => `<span class="jk">${m}</span>`)
    .replace(/:\s*(true|false)/g, `: <span class="jn">$1</span>`)
    .replace(/:\s*("(?:\\.|[^"\\])*")/g, (m, s) => {
      if (/^"\{/.test(s)) return `: <span class="jref">${s}</span>`;
      if (DTCG_TYPES.test(s))  return `: <span class="jt">${s}</span>`;
      return `: <span class="js">${s}</span>`;
    })
    .replace(/:\s*(-?\d+(?:\.\d+)?)/g, `: <span class="jn">$1</span>`);
}

// ─── Render ───────────────────────────────────────────────────────────────────

// Size a <select> to its current value text so the trailing chevron sits flush
const _fitCanvas = document.createElement('canvas');
function fitSelect(sel) {
  const ctx = _fitCanvas.getContext('2d');
  const cs = getComputedStyle(sel);
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  sel.style.width = Math.ceil(ctx.measureText(sel.value).width) + 18 + 'px';
}
// Re-fit all selects once webfonts are fully loaded (Inter arrives async)
document.fonts.ready.then(() => {
  document.querySelectorAll('.seg-select').forEach(fitSelect);
});

function renderPattern() {
  const row = document.getElementById('patternRow');
  row.innerHTML = '';

  state.pattern.forEach((seg, i) => {
    if (i > 0) {
      const sep = document.createElement('span');
      sep.className = 'seg-sep';
      sep.textContent = state.separator;
      row.appendChild(sep);
    }

    const card = document.createElement('div');
    card.className = 'segment-card';
    card.draggable = true;
    card.dataset.index = i;
    card.dataset.type = seg.type;

    card.innerHTML = `
      <span class="drag-handle" aria-hidden="true">⠿</span>
      <span class="seg-rule" aria-hidden="true"></span>
      <label class="sr-only" for="seg-select-${i}">Segment type</label>
      <span class="seg-select-wrap">
        <select class="seg-select" id="seg-select-${i}" aria-label="Segment type">
          ${SEGMENT_TYPES.map(t =>
            `<option value="${t}"${t === seg.type ? ' selected' : ''}>${t}</option>`
          ).join('')}
        </select><span class="seg-chevron" aria-hidden="true"><svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="1,2.5 4,5.5 7,2.5"/></svg></span>
      </span>
      <button class="seg-remove" aria-label="Remove ${seg.type} segment">×</button>
    `;

    const sel = card.querySelector('select');
    fitSelect(sel);

    sel.addEventListener('change', e => {
      saveHistory();
      seg.type = e.target.value;
      fitSelect(e.target);
      renderPreview();
      renderOutput();
    });

    card.querySelector('.seg-remove').addEventListener('click', () => {
      if (state.pattern.length <= 1) return;
      saveHistory();
      const idx = state.pattern.findIndex(s => s.id === seg.id);
      if (idx !== -1) state.pattern.splice(idx, 1);
      render();
    });

    card.addEventListener('dragstart', e => {
      dragState.from = i;
      card.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('is-dragging');
      document.querySelectorAll('.segment-card').forEach(c => {
        c.classList.remove('drop-before','drop-after');
      });
    });
    card.addEventListener('dragover', e => {
      e.preventDefault();
      const cards = [...document.querySelectorAll('.segment-card')];
      cards.forEach(c => c.classList.remove('drop-before','drop-after'));
      const rect = card.getBoundingClientRect();
      const mid = rect.left + rect.width / 2;
      card.classList.add(e.clientX < mid ? 'drop-before' : 'drop-after');
    });
    card.addEventListener('dragleave', () => {
      card.classList.remove('drop-before','drop-after');
    });
    card.addEventListener('drop', e => {
      e.preventDefault();
      card.classList.remove('drop-before','drop-after');
      const rect = card.getBoundingClientRect();
      const mid = rect.left + rect.width / 2;
      const before = e.clientX < mid;
      const to = parseInt(card.dataset.index);
      const from = dragState.from;
      if (from === null || from === to) return;
      saveHistory();
      const items = [...state.pattern];
      const [moved] = items.splice(from, 1);
      let insertAt = to > from ? to - (before ? 1 : 0) : to + (before ? 0 : 1);
      insertAt = Math.max(0, Math.min(insertAt, items.length));
      items.splice(insertAt, 0, moved);
      state.pattern = items;
      render();
    });

    row.appendChild(card);
  });

  const addBtn = document.createElement('button');
  addBtn.className = 'add-segment';
  addBtn.textContent = '+ Add';
  addBtn.addEventListener('click', () => {
    saveHistory();
    const used = state.pattern.map(s => s.type);
    const next = SEGMENT_TYPES.find(t => !used.includes(t)) || SEGMENT_TYPES[0];
    state.pattern.push({ id: uid(), type: next });
    render();
  });
  row.appendChild(addBtn);
}

// Returns ALL insertable types between leftItem and rightItem ([] = nothing to insert)
function getInsertableTypes(leftItem, rightItem, sampleArr) {
  const patternTypes = state.pattern
    .map(s => s.type)
    .filter(t => t !== 'prefix' && t !== 'namespace');
  if (!patternTypes.length) return [];

  // Left bound: last occurrence of leftItem's type (-1 if null/not found)
  const leftBound = leftItem ? patternTypes.lastIndexOf(leftItem.type) : -1;
  // Right bound: first occurrence of rightItem's type (length if null)
  const rightBound = rightItem ? patternTypes.indexOf(rightItem.type) : patternTypes.length;

  const usedTypes = new Set(sampleArr.map(i => i.type));
  const types = [];
  for (let i = leftBound + 1; i < rightBound; i++) {
    if (!usedTypes.has(patternTypes[i])) types.push(patternTypes[i]);
  }
  return types;
}

function buildPreviewTokens(containerId, sampleKey) {
  const container = document.getElementById(containerId);
  const origArr   = previewSamples[sampleKey];
  const patternTypes = new Set(state.pattern.map(s => s.type));
  // Map type → position in pattern for ordering
  const typeOrder = new Map(state.pattern.map((seg, i) => [seg.type, i]));

  // Visible items in pattern order (non-editable only if their type is in pattern)
  const items = origArr
    .filter(item => item.editable !== false || patternTypes.has(item.type))
    .sort((a, b) => (typeOrder.get(a.type) ?? 999) - (typeOrder.get(b.type) ?? 999));

  container.innerHTML = '';

  // Helper: insert button — null if nothing insertable here
  // Single available type → direct insert on click, tooltip label
  // Multiple available types → type-picker popover on hover/click
  const makeInsertBtn = (leftItem, rightItem) => {
    const types = getInsertableTypes(leftItem, rightItem, origArr);
    if (!types.length) return null;

    const btn = document.createElement('button');
    btn.className = 'prev-insert';
    btn.textContent = '+';
    btn.tabIndex = 0;

    const doInsert = (insertType) => {
      const defaultVal = (SEGMENT_OPTIONS[insertType] || ['value'])[0];
      const newItem = { id: uid(), type: insertType, value: defaultVal };
      const targetIdx = rightItem
        ? origArr.findIndex(t => t.id === rightItem.id)
        : origArr.length;
      origArr.splice(targetIdx < 0 ? origArr.length : targetIdx, 0, newItem);
      buildPreviewTokens(containerId, sampleKey);
    };

    if (types.length === 1) {
      // Deterministic — tooltip shows the type, click inserts immediately
      btn.dataset.adds = types[0];
      btn.addEventListener('mouseenter', () => clearTimeout(popoverHideTimer));
      btn.addEventListener('mouseleave', scheduleHidePopover);
      btn.addEventListener('click', e => {
        e.stopPropagation();
        hidePopover();
        doInsert(types[0]);
      });
    } else {
      // Multiple choices — tooltip shows first option, hover/click opens picker
      btn.dataset.adds = types[0];
      btn.addEventListener('mouseenter', () => {
        clearTimeout(popoverHideTimer);
        showInsertPopover(btn, types, doInsert);
      });
      btn.addEventListener('mouseleave', scheduleHidePopover);
      btn.addEventListener('click', e => {
        e.stopPropagation();
        showInsertPopover(btn, types, doInsert);
      });
    }
    return btn;
  };

  // Helper: gap slot.
  // If no insert button exists and we have a separator, return a plain inert sep
  // (no hover interaction — nothing to reveal). Only wrap in .prev-gap when
  // the + button is actually present so the fade-out hover makes sense.
  const makeGap = (leftItem, rightItem, hasSep) => {
    const insertBtn = makeInsertBtn(leftItem, rightItem);

    if (!insertBtn) {
      if (!hasSep) return null;           // edge gap, nothing insertable → skip
      const sep = document.createElement('span');  // plain separator, fully inert
      sep.className = 'prev-sep';
      sep.textContent = state.separator;
      return sep;
    }

    // We have an insert button — wrap in interactive gap
    const gap = document.createElement('span');
    gap.className = hasSep ? 'prev-gap' : 'prev-gap prev-gap-edge';
    if (hasSep) {
      const sep = document.createElement('span');
      sep.className = 'prev-sep';
      sep.textContent = state.separator;
      gap.appendChild(sep);
    }
    gap.appendChild(insertBtn);
    return gap;
  };

  items.forEach((item, i) => {
    const isEditable = item.editable !== false;
    const prevEditable = i > 0 && items[i - 1].editable !== false;

    // Separator / gap before this token
    if (i > 0) {
      if (isEditable || prevEditable) {
        const g = makeGap(items[i - 1], item, true);
        if (g) container.appendChild(g);
      } else {
        const sep = document.createElement('span');
        sep.className = 'prev-sep';
        sep.textContent = state.separator;
        container.appendChild(sep);
      }
    } else if (isEditable) {
      // Leading edge gap before first editable item
      const g = makeGap(null, item, false);
      if (g) container.appendChild(g);
    }

    // Token
    const wrap = document.createElement('span');
    wrap.className = 'prev-tok' + (isEditable ? ' prev-tok-interactive' : '');
    wrap.dataset.type = item.type;

    const label = document.createElement('span');
    label.className = 'prev-tok-label';
    label.textContent = item.value;
    wrap.appendChild(label);

    const highlightPattern = () => {
      document.querySelectorAll(`#patternRow .segment-card[data-type="${item.type}"]`)
        .forEach(c => c.classList.add('seg-connected'));
    };
    const clearPatternHighlight = () => {
      document.querySelectorAll('#patternRow .segment-card.seg-connected')
        .forEach(c => c.classList.remove('seg-connected'));
    };

    if (isEditable) {
      const opts = SEGMENT_OPTIONS[item.type] || [];
      const allOpts = opts.includes(item.value) ? opts : [item.value, ...opts];

      wrap.addEventListener('mouseenter', () => {
        highlightPattern();
        showPopover(
          wrap, allOpts, item.value,
          newVal => { item.value = newVal; label.textContent = newVal; },
          () => {
            const idx = origArr.findIndex(t => t.id === item.id);
            if (idx !== -1) origArr.splice(idx, 1);
            buildPreviewTokens(containerId, sampleKey);
          }
        );
      });
      wrap.addEventListener('mouseleave', () => { clearPatternHighlight(); scheduleHidePopover(); });
    } else {
      wrap.addEventListener('mouseenter', highlightPattern);
      wrap.addEventListener('mouseleave', clearPatternHighlight);
    }

    container.appendChild(wrap);
  });

  // Trailing edge gap — always attempt; makeGap returns null if nothing is insertable
  const trailingLeft = items.length > 0 ? items[items.length - 1] : null;
  const trailingGap  = makeGap(trailingLeft, null, false);
  if (trailingGap) container.appendChild(trailingGap);
}

function renderPreview() {
  buildPreviewTokens('previewBase',      'base');
  buildPreviewTokens('previewSemantic',  'semantic');
  buildPreviewTokens('previewComponent', 'component');
}

function renderOutput() {
  const tierMap = { tier1: TIER1, tier2: TIER2, tier3: TIER3 };
  const data = buildScaffoldJSON(tierMap[state.tier]);
  const pre = document.getElementById('codeOut');
  pre.innerHTML = '';
  pre.appendChild(buildJSONNode(data, null, 0, true));
}

function render() {
  renderPattern();
  renderPreview();
  renderOutput();
}

// ─── History / Undo ───────────────────────────────────────────────────────────
const history = [];
const MAX_HISTORY = 50;

function saveHistory() {
  history.push(state.pattern.map(s => ({ ...s })));
  if (history.length > MAX_HISTORY) history.shift();
  document.getElementById('undoBtn').disabled = false;
}

function undo() {
  if (!history.length) return;
  state.pattern = history.pop();
  render();
  document.getElementById('undoBtn').disabled = history.length === 0;
}

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
    e.preventDefault();
    undo();
  }
});

document.getElementById('undoBtn').addEventListener('click', undo);

// ─── Drag state ───────────────────────────────────────────────────────────────
const dragState = { from: null };

// ─── Controls ─────────────────────────────────────────────────────────────────

document.querySelectorAll('.sep-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.separator = btn.dataset.sep;
    document.querySelectorAll('.sep-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    render();
  });
});

document.querySelectorAll('#formatSeg .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.format = btn.dataset.format;
    document.querySelectorAll('#formatSeg .seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderOutput();
  });
});

document.querySelectorAll('.tier-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    state.tier = tab.dataset.tier;
    document.querySelectorAll('.tier-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderOutput();
  });
});

document.getElementById('copyBtn').addEventListener('click', () => {
  const tierMap = { tier1: TIER1, tier2: TIER2, tier3: TIER3 };
  const json = buildScaffoldJSON(tierMap[state.tier]);
  navigator.clipboard.writeText(JSON.stringify(json, null, 2)).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Copy scaffold'; btn.classList.remove('copied'); }, 2000);
  });
});

// ─── Popover ──────────────────────────────────────────────────────────────────

const popoverEl = document.getElementById('tokenPopover');
let popoverHideTimer = null;
let popoverOnChange = null;

function showPopover(anchor, options, currentVal, onChange, onRemove) {
  clearTimeout(popoverHideTimer);
  popoverOnChange = onChange;
  popoverEl.innerHTML = '';

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'popover-opt' + (opt === currentVal ? ' is-current' : '');
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      onChange(opt);
      hidePopover();
    });
    popoverEl.appendChild(btn);
  });

  if (onRemove) {
    const divider = document.createElement('div');
    divider.className = 'popover-divider';
    popoverEl.appendChild(divider);

    const rmBtn = document.createElement('button');
    rmBtn.className = 'popover-opt popover-remove';
    rmBtn.innerHTML = '<span style="font-size:13px;line-height:1">×</span> Remove value';
    rmBtn.addEventListener('click', () => {
      onRemove();
      hidePopover();
    });
    popoverEl.appendChild(rmBtn);
  }

  const rect = anchor.getBoundingClientRect();
  popoverEl.style.left = rect.left + 'px';
  popoverEl.style.top  = (rect.bottom + 8) + 'px';
  popoverEl.classList.add('visible');
}

function scheduleHidePopover() {
  popoverHideTimer = setTimeout(hidePopover, 120);
}

function hidePopover() {
  clearTimeout(popoverHideTimer);
  popoverEl.classList.remove('visible');
}

popoverEl.addEventListener('mouseenter', () => clearTimeout(popoverHideTimer));
popoverEl.addEventListener('mouseleave', scheduleHidePopover);

// Type-picker popover for + buttons with multiple insertable options
function showInsertPopover(anchor, types, onSelect) {
  clearTimeout(popoverHideTimer);
  popoverEl.innerHTML = '';
  types.forEach(type => {
    const btn = document.createElement('button');
    btn.className = 'popover-opt';
    const defVal = (SEGMENT_OPTIONS[type] || [''])[0];
    btn.innerHTML = `${type}<span style="opacity:0.4;font-size:10px;margin-left:6px">${defVal}</span>`;
    btn.addEventListener('click', () => { hidePopover(); onSelect(type); });
    popoverEl.appendChild(btn);
  });
  const rect = anchor.getBoundingClientRect();
  popoverEl.style.left = rect.left + 'px';
  popoverEl.style.top  = (rect.bottom + 8) + 'px';
  popoverEl.classList.add('visible');
}

// Click outside closes popover
document.addEventListener('click', e => {
  if (!popoverEl.contains(e.target) && !e.target.closest('.prev-tok-interactive')) {
    hidePopover();
  }
});

// ─── Pattern ghost on preview focus/hover ────────────────────────────────────

let ghostClearTimer = null;

function applyPatternGhost(sampleKey) {
  clearTimeout(ghostClearTimer);
  const activeTypes = getActiveTypes(sampleKey);

  const cards = [...document.querySelectorAll('#patternRow .segment-card')];
  const seps  = [...document.querySelectorAll('#patternRow .seg-sep')];

  cards.forEach((card, i) => {
    const isActive = activeTypes.has(card.dataset.type);
    card.classList.toggle('seg-ghost', !isActive);
    // Ghost the separator that sits between card[i] and card[i+1]
    if (seps[i]) {
      const nextActive = cards[i + 1] ? activeTypes.has(cards[i + 1].dataset.type) : true;
      seps[i].classList.toggle('seg-ghost', !isActive || !nextActive);
    }
  });
}

function clearPatternGhost(delay = 80) {
  ghostClearTimer = setTimeout(() => {
    document.querySelectorAll('#patternRow .segment-card, #patternRow .seg-sep')
      .forEach(el => el.classList.remove('seg-ghost'));
  }, delay);
}

// Wire hover on each preview bar
document.querySelectorAll('.preview-bar[data-sample]').forEach(bar => {
  const key = bar.dataset.sample;
  bar.addEventListener('mouseenter', () => applyPatternGhost(key));
  bar.addEventListener('mouseleave', () => {
    // Only clear if focus hasn't moved inside the bar
    if (!bar.contains(document.activeElement)) clearPatternGhost();
  });
  bar.addEventListener('focusin',  () => applyPatternGhost(key));
  bar.addEventListener('focusout', e => {
    // Don't clear if focus moved to another element within the same bar
    if (!bar.contains(e.relatedTarget)) clearPatternGhost();
  });
});

// ─── Theme toggle ─────────────────────────────────────────────────────────────
document.querySelectorAll('#themeToggle .theme-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    const isLight = btn.dataset.theme === 'light';
    document.body.classList.toggle('light-mode', isLight);
    document.querySelectorAll('#themeToggle .theme-opt').forEach(b =>
      b.classList.toggle('active', b === btn)
    );
  });
});

// ─── URL Share ────────────────────────────────────────────────────────────────

function encodeStateToURL() {
  const params = new URLSearchParams();
  params.set('sep', state.separator);
  params.set('pat', state.pattern.map(s => s.type).join(','));
  params.set('fmt', state.format);
  const url = location.href.split('?')[0] + '?' + params.toString();
  return url;
}

function loadStateFromURL() {
  const params = new URLSearchParams(location.search);
  if (params.has('sep')) {
    const sep = params.get('sep');
    if (['.', '-', '/'].includes(sep)) {
      state.separator = sep;
      document.querySelectorAll('.sep-btn').forEach(b => {
        const active = b.dataset.sep === sep;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    }
  }
  if (params.has('pat')) {
    const types = params.get('pat').split(',').filter(t => SEGMENT_TYPES.includes(t));
    if (types.length) {
      state.pattern = types.map(t => ({ id: uid(), type: t }));
    }
  }
  if (params.has('fmt')) {
    const fmt = params.get('fmt');
    if (['flat', 'composite'].includes(fmt)) {
      state.format = fmt;
      document.querySelectorAll('#formatSeg .seg-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.format === fmt);
      });
    }
  }
}

let shareTimer;
document.getElementById('shareBtn').addEventListener('click', () => {
  const url = encodeStateToURL();
  const btn = document.getElementById('shareBtn');
  const label = document.getElementById('shareBtnLabel');
  navigator.clipboard.writeText(url).then(() => {
    btn.classList.add('copied');
    label.textContent = 'Copied!';
    clearTimeout(shareTimer);
    shareTimer = setTimeout(() => {
      btn.classList.remove('copied');
      label.textContent = 'Share';
    }, 2000);
  });
});

// ─── AI Prompt copy ───────────────────────────────────────────────────────────

let promptTimer;
document.getElementById('promptCopyBtn').addEventListener('click', () => {
  const prompt = generateAIPrompt();
  const btn = document.getElementById('promptCopyBtn');
  const label = document.getElementById('promptCopyLabel');
  navigator.clipboard.writeText(prompt).then(() => {
    btn.classList.add('copied');
    label.textContent = 'Copied!';
    clearTimeout(promptTimer);
    promptTimer = setTimeout(() => {
      btn.classList.remove('copied');
      label.textContent = 'Copy prompt';
    }, 2000);
  });
});

// ─── Init ─────────────────────────────────────────────────────────────────────
loadStateFromURL();
render();
