/* ============================================
   PERSONAL LOGO ARCHITECT — Core Logic
   ============================================ */

(function () {
    'use strict';

    /* ------------------------------------------
       VIBE → COLOR PALETTE DATABASE
    ------------------------------------------ */
    var PALETTES = {
        coffee:   { pri: '#5C3D2E', sec: '#B68D6F', acc: '#E8D5B7', bg1: '#6F4E37', bg2: '#3C2415', txt: '#FFF8F0', font: 'Georgia, serif' },
        cafe:     { pri: '#5C3D2E', sec: '#B68D6F', acc: '#E8D5B7', bg1: '#6F4E37', bg2: '#3C2415', txt: '#FFF8F0', font: 'Georgia, serif' },
        bakery:   { pri: '#8B6914', sec: '#D4A574', acc: '#F5DEB3', bg1: '#C4956A', bg2: '#7A4B2A', txt: '#FFF5E6', font: 'Georgia, serif' },
        tech:     { pri: '#60A5FA', sec: '#3B82F6', acc: '#93C5FD', bg1: '#1E40AF', bg2: '#0F172A', txt: '#E0EAFF', font: 'system-ui, sans-serif' },
        digital:  { pri: '#38BDF8', sec: '#0EA5E9', acc: '#7DD3FC', bg1: '#0369A1', bg2: '#0C1929', txt: '#E0F2FE', font: 'system-ui, sans-serif' },
        code:     { pri: '#34D399', sec: '#10B981', acc: '#6EE7B7', bg1: '#064E3B', bg2: '#0B1120', txt: '#D1FAE5', font: '"Courier New", monospace' },
        cyber:    { pri: '#00FF88', sec: '#00CC6A', acc: '#66FFAA', bg1: '#0A1628', bg2: '#000000', txt: '#00FF88', font: '"Courier New", monospace' },
        ai:       { pri: '#818CF8', sec: '#6366F1', acc: '#A5B4FC', bg1: '#312E81', bg2: '#0F0E24', txt: '#E0E7FF', font: 'system-ui, sans-serif' },
        software: { pri: '#60A5FA', sec: '#3B82F6', acc: '#93C5FD', bg1: '#1E3A5F', bg2: '#0F172A', txt: '#DBEAFE', font: 'system-ui, sans-serif' },
        luxury:   { pri: '#D4AF37', sec: '#FFD700', acc: '#F5E6A3', bg1: '#1A1A1A', bg2: '#000000', txt: '#D4AF37', font: 'Georgia, serif' },
        premium:  { pri: '#C9B037', sec: '#D4AF37', acc: '#E8D788', bg1: '#1C1C1C', bg2: '#0A0A0A', txt: '#E8D788', font: 'Georgia, serif' },
        elegant:  { pri: '#C0A36E', sec: '#8B7D3C', acc: '#E0D5B0', bg1: '#2C2C2C', bg2: '#111111', txt: '#E0D5B0', font: 'Georgia, serif' },
        royal:    { pri: '#FFD700', sec: '#8B008B', acc: '#E6C200', bg1: '#2E0854', bg2: '#120029', txt: '#FFD700', font: 'Georgia, serif' },
        gold:     { pri: '#FFD700', sec: '#DAA520', acc: '#FFFACD', bg1: '#1A1A1A', bg2: '#000000', txt: '#FFD700', font: 'Georgia, serif' },
        nature:   { pri: '#4ADE80', sec: '#22C55E', acc: '#86EFAC', bg1: '#166534', bg2: '#0A2E14', txt: '#DCFCE7', font: 'Georgia, serif' },
        eco:      { pri: '#34D399', sec: '#059669', acc: '#6EE7B7', bg1: '#064E3B', bg2: '#022C22', txt: '#D1FAE5', font: 'system-ui, sans-serif' },
        green:    { pri: '#4ADE80', sec: '#16A34A', acc: '#BBF7D0', bg1: '#14532D', bg2: '#052E16', txt: '#F0FDF4', font: 'system-ui, sans-serif' },
        organic:  { pri: '#84CC16', sec: '#65A30D', acc: '#D9F99D', bg1: '#365314', bg2: '#1A2E05', txt: '#ECFCCB', font: 'Georgia, serif' },
        garden:   { pri: '#A3E635', sec: '#22C55E', acc: '#D9F99D', bg1: '#1A4D2E', bg2: '#0A2F14', txt: '#F0FDF4', font: 'Georgia, serif' },
        health:   { pri: '#2DD4BF', sec: '#14B8A6', acc: '#99F6E4', bg1: '#115E59', bg2: '#042F2E', txt: '#CCFBF1', font: 'system-ui, sans-serif' },
        medical:  { pri: '#22D3EE', sec: '#06B6D4', acc: '#A5F3FC', bg1: '#155E75', bg2: '#083344', txt: '#CFFAFE', font: 'system-ui, sans-serif' },
        wellness: { pri: '#5EEAD4', sec: '#14B8A6', acc: '#99F6E4', bg1: '#134E4A', bg2: '#042F2E', txt: '#CCFBF1', font: 'Georgia, serif' },
        spa:      { pri: '#C4B5FD', sec: '#8B5CF6', acc: '#DDD6FE', bg1: '#3B1F7E', bg2: '#1E103F', txt: '#EDE9FE', font: 'Georgia, serif' },
        creative: { pri: '#E879F9', sec: '#A855F7', acc: '#F0ABFC', bg1: '#6B21A8', bg2: '#2E0A4C', txt: '#FAE8FF', font: '"Trebuchet MS", sans-serif' },
        art:      { pri: '#F472B6', sec: '#EC4899', acc: '#FBCFE8', bg1: '#831843', bg2: '#3B0624', txt: '#FCE7F3', font: '"Trebuchet MS", sans-serif' },
        design:   { pri: '#C084FC', sec: '#9333EA', acc: '#E9D5FF', bg1: '#581C87', bg2: '#2E0A46', txt: '#F3E8FF', font: 'system-ui, sans-serif' },
        studio:   { pri: '#FB923C', sec: '#F97316', acc: '#FED7AA', bg1: '#7C2D12', bg2: '#3B1106', txt: '#FFF7ED', font: 'system-ui, sans-serif' },
        food:     { pri: '#FB923C', sec: '#EF4444', acc: '#FDBA74', bg1: '#991B1B', bg2: '#450A0A', txt: '#FEF2F2', font: 'Georgia, serif' },
        restaurant: { pri: '#F87171', sec: '#EF4444', acc: '#FCA5A5', bg1: '#7F1D1D', bg2: '#3B0D0D', txt: '#FEF2F2', font: 'Georgia, serif' },
        kitchen:  { pri: '#FB923C', sec: '#EA580C', acc: '#FED7AA', bg1: '#7C2D12', bg2: '#431407', txt: '#FFF7ED', font: 'Georgia, serif' },
        chef:     { pri: '#FBBF24', sec: '#F59E0B', acc: '#FDE68A', bg1: '#78350F', bg2: '#3B1A06', txt: '#FFFBEB', font: 'Georgia, serif' },
        minimal:  { pri: '#6B7280', sec: '#374151', acc: '#D1D5DB', bg1: '#F9FAFB', bg2: '#E5E7EB', txt: '#111827', font: 'system-ui, sans-serif' },
        simple:   { pri: '#9CA3AF', sec: '#4B5563', acc: '#E5E7EB', bg1: '#FFFFFF', bg2: '#F3F4F6', txt: '#111827', font: 'system-ui, sans-serif' },
        modern:   { pri: '#6366F1', sec: '#4F46E5', acc: '#A5B4FC', bg1: '#1E1B4B', bg2: '#0C0A2A', txt: '#E0E7FF', font: 'system-ui, sans-serif' },
        sleek:    { pri: '#94A3B8', sec: '#64748B', acc: '#CBD5E1', bg1: '#0F172A', bg2: '#020617', txt: '#E2E8F0', font: 'system-ui, sans-serif' },
        fire:     { pri: '#FB923C', sec: '#EF4444', acc: '#FDE047', bg1: '#7C2D12', bg2: '#450A0A', txt: '#FEF9C3', font: '"Trebuchet MS", sans-serif' },
        energy:   { pri: '#FBBF24', sec: '#F59E0B', acc: '#FDE68A', bg1: '#B45309', bg2: '#78350F', txt: '#FFFBEB', font: '"Trebuchet MS", sans-serif' },
        power:    { pri: '#EF4444', sec: '#DC2626', acc: '#FCA5A5', bg1: '#7F1D1D', bg2: '#450A0A', txt: '#FEF2F2', font: 'system-ui, sans-serif' },
        bold:     { pri: '#F97316', sec: '#EA580C', acc: '#FDBA74', bg1: '#431407', bg2: '#1C0800', txt: '#FFF7ED', font: 'system-ui, sans-serif' },
        ocean:    { pri: '#38BDF8', sec: '#0284C7', acc: '#7DD3FC', bg1: '#075985', bg2: '#0C4A6E', txt: '#E0F2FE', font: 'Georgia, serif' },
        sea:      { pri: '#22D3EE', sec: '#0891B2', acc: '#67E8F9', bg1: '#155E75', bg2: '#083344', txt: '#CFFAFE', font: 'Georgia, serif' },
        water:    { pri: '#38BDF8', sec: '#0EA5E9', acc: '#BAE6FD', bg1: '#0C4A6E', bg2: '#082F49', txt: '#E0F2FE', font: 'Georgia, serif' },
        marine:   { pri: '#2DD4BF', sec: '#0D9488', acc: '#5EEAD4', bg1: '#134E4A', bg2: '#042F2E', txt: '#CCFBF1', font: 'Georgia, serif' },
        sport:    { pri: '#F97316', sec: '#22C55E', acc: '#FDE047', bg1: '#1E3A5F', bg2: '#0C1929', txt: '#FFFFFF', font: 'system-ui, sans-serif' },
        fitness:  { pri: '#EF4444', sec: '#F97316', acc: '#FCA5A5', bg1: '#1C1917', bg2: '#0C0A09', txt: '#FAFAF9', font: 'system-ui, sans-serif' },
        gym:      { pri: '#EF4444', sec: '#B91C1C', acc: '#FCA5A5', bg1: '#18181B', bg2: '#09090B', txt: '#F4F4F5', font: 'system-ui, sans-serif' },
        music:    { pri: '#C084FC', sec: '#7C3AED', acc: '#DDD6FE', bg1: '#4C1D95', bg2: '#1E0A3C', txt: '#EDE9FE', font: '"Trebuchet MS", sans-serif' },
        sound:    { pri: '#A78BFA', sec: '#7C3AED', acc: '#C4B5FD', bg1: '#3B0764', bg2: '#1A0330', txt: '#F5F3FF', font: '"Trebuchet MS", sans-serif' },
        vintage:  { pri: '#A3835A', sec: '#8B6D45', acc: '#D4B896', bg1: '#44372A', bg2: '#2C2218', txt: '#F5EEE6', font: 'Georgia, serif' },
        retro:    { pri: '#D97706', sec: '#92400E', acc: '#FCD34D', bg1: '#451A03', bg2: '#27130A', txt: '#FFFBEB', font: 'Georgia, serif' },
        classic:  { pri: '#78716C', sec: '#57534E', acc: '#D6D3D1', bg1: '#292524', bg2: '#1C1917', txt: '#F5F5F4', font: 'Georgia, serif' },
        love:     { pri: '#FB7185', sec: '#E11D48', acc: '#FDA4AF', bg1: '#881337', bg2: '#4C0519', txt: '#FFE4E6', font: 'Georgia, serif' },
        romance:  { pri: '#F9A8D4', sec: '#EC4899', acc: '#FBCFE8', bg1: '#831843', bg2: '#500724', txt: '#FCE7F3', font: 'Georgia, serif' },
        wedding:  { pri: '#E8C4C4', sec: '#D4A0A0', acc: '#F5E6E6', bg1: '#FFF5F5', bg2: '#FFE0E0', txt: '#5C2020', font: 'Georgia, serif' },
        space:    { pri: '#818CF8', sec: '#6366F1', acc: '#A5B4FC', bg1: '#0F0B2E', bg2: '#000011', txt: '#C7D2FE', font: 'system-ui, sans-serif' },
        cosmic:   { pri: '#A78BFA', sec: '#7C3AED', acc: '#C4B5FD', bg1: '#120B30', bg2: '#050215', txt: '#DDD6FE', font: 'system-ui, sans-serif' },
        galaxy:   { pri: '#E879F9', sec: '#6366F1', acc: '#F0ABFC', bg1: '#1E0640', bg2: '#0A0218', txt: '#FAE8FF', font: 'system-ui, sans-serif' },
        star:     { pri: '#FBBF24', sec: '#F59E0B', acc: '#FDE68A', bg1: '#0F172A', bg2: '#020617', txt: '#FEF3C7', font: 'system-ui, sans-serif' },
        fashion:  { pri: '#F472B6', sec: '#BE185D', acc: '#FBCFE8', bg1: '#1A1A1A', bg2: '#000000', txt: '#FCE7F3', font: 'Georgia, serif' },
        beauty:   { pri: '#F9A8D4', sec: '#DB2777', acc: '#FBCFE8', bg1: '#500724', bg2: '#2D0414', txt: '#FCE7F3', font: 'Georgia, serif' },
        travel:   { pri: '#38BDF8', sec: '#F97316', acc: '#7DD3FC', bg1: '#0C4A6E', bg2: '#1E3A5F', txt: '#E0F2FE', font: 'system-ui, sans-serif' },
        adventure:{ pri: '#FBBF24', sec: '#22C55E', acc: '#FDE68A', bg1: '#14532D', bg2: '#052E16', txt: '#FEF9C3', font: '"Trebuchet MS", sans-serif' },
        finance:  { pri: '#22C55E', sec: '#15803D', acc: '#86EFAC', bg1: '#0F172A', bg2: '#020617', txt: '#DCFCE7', font: 'system-ui, sans-serif' },
        money:    { pri: '#4ADE80', sec: '#16A34A', acc: '#BBF7D0', bg1: '#14532D', bg2: '#052E16', txt: '#F0FDF4', font: 'system-ui, sans-serif' },
        education:{ pri: '#3B82F6', sec: '#1D4ED8', acc: '#93C5FD', bg1: '#1E3A5F', bg2: '#172554', txt: '#DBEAFE', font: 'Georgia, serif' },
        book:     { pri: '#A16207', sec: '#854D0E', acc: '#FDE68A', bg1: '#422006', bg2: '#271205', txt: '#FEF9C3', font: 'Georgia, serif' },
        pet:      { pri: '#FB923C', sec: '#EA580C', acc: '#FED7AA', bg1: '#4A2310', bg2: '#2C1408', txt: '#FFF7ED', font: '"Trebuchet MS", sans-serif' },
        gaming:   { pri: '#A855F7', sec: '#7C3AED', acc: '#C084FC', bg1: '#1A0530', bg2: '#0D0218', txt: '#E9D5FF', font: 'system-ui, sans-serif' },
        dark:     { pri: '#A1A1AA', sec: '#71717A', acc: '#D4D4D8', bg1: '#18181B', bg2: '#09090B', txt: '#F4F4F5', font: 'system-ui, sans-serif' },
        clean:    { pri: '#06B6D4', sec: '#0891B2', acc: '#67E8F9', bg1: '#FFFFFF', bg2: '#F0FDFA', txt: '#134E4A', font: 'system-ui, sans-serif' },
        fun:      { pri: '#F472B6', sec: '#A855F7', acc: '#FDE047', bg1: '#4C1D95', bg2: '#831843', txt: '#FFFFFF', font: '"Trebuchet MS", sans-serif' },
        happy:    { pri: '#FBBF24', sec: '#FB923C', acc: '#FDE68A', bg1: '#F97316', bg2: '#EA580C', txt: '#FFFFFF', font: '"Trebuchet MS", sans-serif' },
        calm:     { pri: '#67E8F9', sec: '#22D3EE', acc: '#A5F3FC', bg1: '#164E63', bg2: '#083344', txt: '#ECFEFF', font: 'Georgia, serif' },
        zen:      { pri: '#A3E635', sec: '#84CC16', acc: '#D9F99D', bg1: '#1A2E05', bg2: '#0F1B03', txt: '#F7FEE7', font: 'Georgia, serif' },
        night:    { pri: '#818CF8', sec: '#6366F1', acc: '#A5B4FC', bg1: '#0F0B2E', bg2: '#020617', txt: '#C7D2FE', font: 'system-ui, sans-serif' },
        sun:      { pri: '#FBBF24', sec: '#F59E0B', acc: '#FDE68A', bg1: '#EA580C', bg2: '#92400E', txt: '#FFFBEB', font: '"Trebuchet MS", sans-serif' },
        ice:      { pri: '#BAE6FD', sec: '#7DD3FC', acc: '#E0F2FE', bg1: '#0C4A6E', bg2: '#082F49', txt: '#F0F9FF', font: 'system-ui, sans-serif' },
        mountain: { pri: '#78716C', sec: '#57534E', acc: '#A8A29E', bg1: '#292524', bg2: '#1C1917', txt: '#F5F5F4', font: 'Georgia, serif' },
        earth:    { pri: '#A16207', sec: '#78350F', acc: '#D97706', bg1: '#422006', bg2: '#27130A', txt: '#FEF3C7', font: 'Georgia, serif' },
        urban:    { pri: '#94A3B8', sec: '#475569', acc: '#CBD5E1', bg1: '#1E293B', bg2: '#0F172A', txt: '#F1F5F9', font: 'system-ui, sans-serif' },
        industrial: { pri: '#A8A29E', sec: '#78716C', acc: '#D6D3D1', bg1: '#292524', bg2: '#1C1917', txt: '#F5F5F4', font: 'system-ui, sans-serif' }
    };

    var DEFAULT_PALETTE = { pri: '#6366F1', sec: '#A855F7', acc: '#C084FC', bg1: '#312E81', bg2: '#1E1B4B', txt: '#E0E7FF', font: 'system-ui, sans-serif' };

    /* ------------------------------------------
       VIBE → ICON CATEGORY MAPPING
    ------------------------------------------ */
    var VIBE_ICONS = {
        coffee: 'cup', cafe: 'cup', bakery: 'cup',
        tech: 'chip', digital: 'chip', code: 'chip', cyber: 'chip', ai: 'chip', software: 'chip',
        luxury: 'diamond', premium: 'diamond', elegant: 'diamond', royal: 'crown', gold: 'crown',
        nature: 'leaf', eco: 'leaf', green: 'leaf', organic: 'leaf', garden: 'leaf',
        health: 'cross', medical: 'cross', wellness: 'cross', spa: 'lotus',
        creative: 'palette', art: 'palette', design: 'palette', studio: 'palette',
        food: 'utensil', restaurant: 'utensil', kitchen: 'utensil', chef: 'utensil',
        minimal: 'geo', simple: 'geo', modern: 'geo', sleek: 'geo',
        fire: 'flame', energy: 'bolt', power: 'bolt', bold: 'bolt',
        ocean: 'wave', sea: 'wave', water: 'wave', marine: 'wave',
        sport: 'dumbbell', fitness: 'dumbbell', gym: 'dumbbell',
        music: 'note', sound: 'note',
        vintage: 'shield', retro: 'shield', classic: 'shield',
        love: 'heart', romance: 'heart', wedding: 'heart',
        space: 'planet', cosmic: 'planet', galaxy: 'planet', star: 'starShape', night: 'planet',
        fashion: 'diamond', beauty: 'diamond',
        travel: 'compass', adventure: 'compass',
        finance: 'chart', money: 'chart',
        education: 'book', book: 'book',
        pet: 'paw', gaming: 'controller',
        dark: 'geo', clean: 'geo',
        fun: 'starShape', happy: 'starShape',
        calm: 'wave', zen: 'lotus',
        sun: 'sunIcon', ice: 'snowflake',
        mountain: 'mountain', earth: 'mountain',
        urban: 'building', industrial: 'building'
    };

    /* ------------------------------------------
       TAGLINE TEMPLATES per CATEGORY
    ------------------------------------------ */
    var TAGLINES = {
        cup:      ['Brewed to Perfection', 'Savor Every Sip', 'Taste the Warmth', 'Crafted with Care'],
        chip:     ['Innovate Forward', 'Built for Tomorrow', 'Smart by Design', 'Code. Create. Conquer.'],
        diamond:  ['Define Elegance', 'Luxury Redefined', 'Timeless Excellence', 'Exquisite by Nature'],
        crown:    ['Reign Supreme', 'The Gold Standard', 'Crowned in Excellence', 'Majesty Meets Craft'],
        leaf:     ['Rooted in Nature', 'Grow Naturally', 'Pure & Organic', 'Harmony with Earth'],
        cross:    ['Care Beyond Measure', 'Wellness First', 'Your Health, Our Mission', 'Healing Starts Here'],
        lotus:    ['Find Your Balance', 'Peace Within', 'Serenity Awaits', 'Mind. Body. Soul.'],
        palette:  ['Create Boldly', 'Art Meets Vision', 'Design Without Limits', 'Imagine. Create. Inspire.'],
        utensil:  ['Taste the Difference', 'Flavor Crafted', 'A Feast for the Senses', 'Served with Passion'],
        geo:      ['Simply Better', 'Less is More', 'Clean & Modern', 'Designed with Purpose'],
        flame:    ['Ignite Your Passion', 'Fuel the Fire', 'Burn Brighter', 'Unstoppable Force'],
        bolt:     ['Power Unleashed', 'Energize Everything', 'Bold Moves Only', 'Charge Ahead'],
        wave:     ['Ride the Flow', 'Deep & Endless', 'Ocean of Possibilities', 'Go with the Flow'],
        dumbbell: ['Push Your Limits', 'Strength Defined', 'Train. Transform. Triumph.', 'No Limits'],
        note:     ['Feel the Beat', 'Sound of Excellence', 'Rhythm & Soul', 'Music Lives Here'],
        shield:   ['Timeless Quality', 'Built to Last', 'Heritage Meets Craft', 'Classic Never Fades'],
        heart:    ['Made with Love', 'Where Love Lives', 'From the Heart', 'Love in Every Detail'],
        planet:   ['Explore the Unknown', 'Beyond Boundaries', 'Infinite Possibilities', 'Reach for the Stars'],
        starShape:['Shine Bright', 'Be the Star', 'Sparkle Always', 'Born to Stand Out'],
        compass:  ['Adventure Awaits', 'Find Your Way', 'Journey Begins Here', 'Explore More'],
        chart:    ['Grow Your Wealth', 'Smart Investments', 'Numbers That Matter', 'Prosper Together'],
        book:     ['Knowledge is Power', 'Learn. Grow. Lead.', 'Wisdom Awaits', 'Open New Chapters'],
        paw:      ['Fur-Ever Friends', 'Love Has Paws', 'Happy Tails', 'Pawsitively Yours'],
        controller:['Level Up', 'Game On', 'Play Beyond', 'Press Start to Win'],
        sunIcon:  ['Rise & Shine', 'Brighter Days Ahead', 'Radiate Warmth', 'Chase the Sun'],
        snowflake:['Cool & Crisp', 'Chill Vibes Only', 'Fresh as Ice', 'Crystal Clear'],
        mountain: ['Reach the Summit', 'Stand Tall', 'Peak Performance', 'Above the Rest'],
        building: ['Build the Future', 'Urban Excellence', 'City Strong', 'Rise Above']
    };

    /* ------------------------------------------
       SVG ICON GENERATORS
       Each returns an SVG fragment string.
       (cx, cy) = center, s = size, c = color
    ------------------------------------------ */
    var ICON_DRAW = {
        cup: function (cx, cy, s, c) {
            var hw = s * 0.3, hh = s * 0.35;
            return '<rect x="' + (cx - hw) + '" y="' + (cy - hh * 0.6) + '" width="' + hw * 2 + '" height="' + hh * 1.4 + '" rx="' + s * 0.04 + '" fill="' + c + '" opacity="0.9"/>' +
                '<path d="M' + (cx + hw) + ',' + (cy - hh * 0.3) + ' Q' + (cx + hw + s * 0.18) + ',' + (cy - hh * 0.3) + ' ' + (cx + hw + s * 0.18) + ',' + cy + ' Q' + (cx + hw + s * 0.18) + ',' + (cy + hh * 0.3) + ' ' + (cx + hw) + ',' + (cy + hh * 0.3) + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.04 + '"/>' +
                '<rect x="' + (cx - hw - s * 0.06) + '" y="' + (cy + hh * 0.85) + '" width="' + (hw * 2 + s * 0.12) + '" height="' + s * 0.05 + '" rx="' + s * 0.025 + '" fill="' + c + '" opacity="0.7"/>' +
                '<line x1="' + (cx - s * 0.12) + '" y1="' + (cy - hh * 0.75) + '" x2="' + (cx - s * 0.1) + '" y2="' + (cy - hh * 1.05) + '" stroke="' + c + '" stroke-width="' + s * 0.03 + '" stroke-linecap="round" opacity="0.5"/>' +
                '<line x1="' + (cx + s * 0.08) + '" y1="' + (cy - hh * 0.75) + '" x2="' + (cx + s * 0.1) + '" y2="' + (cy - hh * 1.1) + '" stroke="' + c + '" stroke-width="' + s * 0.03 + '" stroke-linecap="round" opacity="0.5"/>';
        },
        chip: function (cx, cy, s, c) {
            var hs = s * 0.28;
            var lines = '';
            for (var i = -1; i <= 1; i++) {
                var yy = cy + i * hs * 0.65;
                lines += '<line x1="' + (cx - hs - s * 0.14) + '" y1="' + yy + '" x2="' + (cx - hs) + '" y2="' + yy + '" stroke="' + c + '" stroke-width="' + s * 0.035 + '" stroke-linecap="round"/>';
                lines += '<line x1="' + (cx + hs) + '" y1="' + yy + '" x2="' + (cx + hs + s * 0.14) + '" y2="' + yy + '" stroke="' + c + '" stroke-width="' + s * 0.035 + '" stroke-linecap="round"/>';
            }
            for (var j = -1; j <= 1; j++) {
                var xx = cx + j * hs * 0.65;
                lines += '<line x1="' + xx + '" y1="' + (cy - hs - s * 0.14) + '" x2="' + xx + '" y2="' + (cy - hs) + '" stroke="' + c + '" stroke-width="' + s * 0.035 + '" stroke-linecap="round"/>';
                lines += '<line x1="' + xx + '" y1="' + (cy + hs) + '" x2="' + xx + '" y2="' + (cy + hs + s * 0.14) + '" stroke="' + c + '" stroke-width="' + s * 0.035 + '" stroke-linecap="round"/>';
            }
            return '<rect x="' + (cx - hs) + '" y="' + (cy - hs) + '" width="' + hs * 2 + '" height="' + hs * 2 + '" rx="' + s * 0.06 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.04 + '"/>' +
                '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.1 + '" fill="' + c + '" opacity="0.4"/>' + lines;
        },
        diamond: function (cx, cy, s, c) {
            var d = s * 0.35;
            return '<polygon points="' + cx + ',' + (cy - d) + ' ' + (cx + d) + ',' + cy + ' ' + cx + ',' + (cy + d) + ' ' + (cx - d) + ',' + cy + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.04 + '"/>' +
                '<polygon points="' + cx + ',' + (cy - d * 0.5) + ' ' + (cx + d * 0.5) + ',' + cy + ' ' + cx + ',' + (cy + d * 0.5) + ' ' + (cx - d * 0.5) + ',' + cy + '" fill="' + c + '" opacity="0.3"/>';
        },
        crown: function (cx, cy, s, c) {
            var w = s * 0.38, h = s * 0.3;
            return '<polygon points="' + (cx - w) + ',' + (cy + h * 0.5) + ' ' + (cx - w) + ',' + (cy - h * 0.2) + ' ' + (cx - w * 0.5) + ',' + (cy + h * 0.15) + ' ' + cx + ',' + (cy - h * 0.6) + ' ' + (cx + w * 0.5) + ',' + (cy + h * 0.15) + ' ' + (cx + w) + ',' + (cy - h * 0.2) + ' ' + (cx + w) + ',' + (cy + h * 0.5) + '" fill="' + c + '" opacity="0.85"/>' +
                '<circle cx="' + (cx - w) + '" cy="' + (cy - h * 0.25) + '" r="' + s * 0.04 + '" fill="' + c + '"/>' +
                '<circle cx="' + cx + '" cy="' + (cy - h * 0.65) + '" r="' + s * 0.04 + '" fill="' + c + '"/>' +
                '<circle cx="' + (cx + w) + '" cy="' + (cy - h * 0.25) + '" r="' + s * 0.04 + '" fill="' + c + '"/>';
        },
        leaf: function (cx, cy, s, c) {
            var r = s * 0.35;
            return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 0.55 + '" ry="' + r + '" transform="rotate(-30 ' + cx + ' ' + cy + ')" fill="' + c + '" opacity="0.25"/>' +
                '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 0.55 + '" ry="' + r + '" transform="rotate(-30 ' + cx + ' ' + cy + ')" fill="none" stroke="' + c + '" stroke-width="' + s * 0.035 + '"/>' +
                '<line x1="' + cx + '" y1="' + (cy - r * 0.6) + '" x2="' + cx + '" y2="' + (cy + r * 0.7) + '" stroke="' + c + '" stroke-width="' + s * 0.025 + '" transform="rotate(-30 ' + cx + ' ' + cy + ')"/>';
        },
        cross: function (cx, cy, s, c) {
            var t = s * 0.08, l = s * 0.28;
            return '<rect x="' + (cx - t) + '" y="' + (cy - l) + '" width="' + t * 2 + '" height="' + l * 2 + '" rx="' + t * 0.5 + '" fill="' + c + '"/>' +
                '<rect x="' + (cx - l) + '" y="' + (cy - t) + '" width="' + l * 2 + '" height="' + t * 2 + '" rx="' + t * 0.5 + '" fill="' + c + '"/>';
        },
        lotus: function (cx, cy, s, c) {
            var r = s * 0.22;
            return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 0.45 + '" ry="' + r + '" fill="' + c + '" opacity="0.35"/>' +
                '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 0.45 + '" ry="' + r + '" fill="' + c + '" opacity="0.25" transform="rotate(35 ' + cx + ' ' + cy + ')"/>' +
                '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 0.45 + '" ry="' + r + '" fill="' + c + '" opacity="0.25" transform="rotate(-35 ' + cx + ' ' + cy + ')"/>' +
                '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 0.45 + '" ry="' + r + '" fill="' + c + '" opacity="0.15" transform="rotate(65 ' + cx + ' ' + cy + ')"/>' +
                '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 0.45 + '" ry="' + r + '" fill="' + c + '" opacity="0.15" transform="rotate(-65 ' + cx + ' ' + cy + ')"/>';
        },
        palette: function (cx, cy, s, c) {
            return '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.32 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.04 + '"/>' +
                '<circle cx="' + (cx - s * 0.12) + '" cy="' + (cy - s * 0.14) + '" r="' + s * 0.06 + '" fill="' + c + '"/>' +
                '<circle cx="' + (cx + s * 0.12) + '" cy="' + (cy - s * 0.1) + '" r="' + s * 0.05 + '" fill="' + c + '" opacity="0.7"/>' +
                '<circle cx="' + (cx - s * 0.05) + '" cy="' + (cy + s * 0.14) + '" r="' + s * 0.07 + '" fill="' + c + '" opacity="0.5"/>' +
                '<circle cx="' + (cx + s * 0.16) + '" cy="' + (cy + s * 0.08) + '" r="' + s * 0.04 + '" fill="' + c + '" opacity="0.6"/>';
        },
        utensil: function (cx, cy, s, c) {
            var h = s * 0.36;
            return '<rect x="' + (cx - s * 0.04) + '" y="' + (cy - h) + '" width="' + s * 0.08 + '" height="' + h * 2 + '" rx="' + s * 0.04 + '" fill="' + c + '"/>' +
                '<circle cx="' + cx + '" cy="' + (cy - h - s * 0.02) + '" r="' + s * 0.12 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.035 + '"/>' +
                '<line x1="' + (cx + s * 0.22) + '" y1="' + (cy - h * 0.85) + '" x2="' + (cx + s * 0.22) + '" y2="' + (cy + h * 0.3) + '" stroke="' + c + '" stroke-width="' + s * 0.035 + '" stroke-linecap="round"/>' +
                '<line x1="' + (cx + s * 0.14) + '" y1="' + (cy - h * 0.85) + '" x2="' + (cx + s * 0.14) + '" y2="' + (cy - h * 0.3) + '" stroke="' + c + '" stroke-width="' + s * 0.025 + '" stroke-linecap="round"/>' +
                '<line x1="' + (cx + s * 0.30) + '" y1="' + (cy - h * 0.85) + '" x2="' + (cx + s * 0.30) + '" y2="' + (cy - h * 0.3) + '" stroke="' + c + '" stroke-width="' + s * 0.025 + '" stroke-linecap="round"/>';
        },
        geo: function (cx, cy, s, c) {
            return '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.3 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.035 + '"/>' +
                '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.18 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.025 + '" opacity="0.5"/>' +
                '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.08 + '" fill="' + c + '" opacity="0.6"/>';
        },
        flame: function (cx, cy, s, c) {
            var h = s * 0.38;
            return '<path d="M' + cx + ',' + (cy - h) + ' Q' + (cx + h * 0.6) + ',' + (cy - h * 0.3) + ' ' + (cx + h * 0.35) + ',' + (cy + h * 0.5) + ' Q' + (cx + h * 0.2) + ',' + (cy + h * 0.8) + ' ' + cx + ',' + (cy + h * 0.7) + ' Q' + (cx - h * 0.2) + ',' + (cy + h * 0.8) + ' ' + (cx - h * 0.35) + ',' + (cy + h * 0.5) + ' Q' + (cx - h * 0.6) + ',' + (cy - h * 0.3) + ' ' + cx + ',' + (cy - h) + ' Z" fill="' + c + '" opacity="0.8"/>' +
                '<path d="M' + cx + ',' + (cy - h * 0.35) + ' Q' + (cx + h * 0.25) + ',' + (cy + h * 0.1) + ' ' + (cx + h * 0.12) + ',' + (cy + h * 0.45) + ' Q' + cx + ',' + (cy + h * 0.6) + ' ' + (cx - h * 0.12) + ',' + (cy + h * 0.45) + ' Q' + (cx - h * 0.25) + ',' + (cy + h * 0.1) + ' ' + cx + ',' + (cy - h * 0.35) + ' Z" fill="' + c + '" opacity="0.4"/>';
        },
        bolt: function (cx, cy, s, c) {
            var h = s * 0.38, w = s * 0.2;
            return '<polygon points="' + (cx - w * 0.2) + ',' + (cy - h) + ' ' + (cx + w) + ',' + (cy - h) + ' ' + (cx - w * 0.1) + ',' + (cy - h * 0.05) + ' ' + (cx + w * 0.6) + ',' + (cy - h * 0.05) + ' ' + (cx - w * 0.5) + ',' + (cy + h) + ' ' + (cx + w * 0.15) + ',' + (cy + h * 0.05) + ' ' + (cx - w * 0.5) + ',' + (cy + h * 0.05) + '" fill="' + c + '" opacity="0.85"/>';
        },
        wave: function (cx, cy, s, c) {
            var w = s * 0.38, a = s * 0.1;
            var lines = '';
            for (var i = -1; i <= 1; i++) {
                var yy = cy + i * a * 1.8;
                lines += '<path d="M' + (cx - w) + ',' + yy + ' Q' + (cx - w * 0.5) + ',' + (yy - a) + ' ' + cx + ',' + yy + ' Q' + (cx + w * 0.5) + ',' + (yy + a) + ' ' + (cx + w) + ',' + yy + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.035 + '" stroke-linecap="round" opacity="' + (1 - Math.abs(i) * 0.25) + '"/>';
            }
            return lines;
        },
        dumbbell: function (cx, cy, s, c) {
            var w = s * 0.35;
            return '<rect x="' + (cx - w) + '" y="' + (cy - s * 0.15) + '" width="' + s * 0.14 + '" height="' + s * 0.3 + '" rx="' + s * 0.03 + '" fill="' + c + '"/>' +
                '<rect x="' + (cx + w - s * 0.14) + '" y="' + (cy - s * 0.15) + '" width="' + s * 0.14 + '" height="' + s * 0.3 + '" rx="' + s * 0.03 + '" fill="' + c + '"/>' +
                '<rect x="' + (cx - w + s * 0.14) + '" y="' + (cy - s * 0.04) + '" width="' + (w * 2 - s * 0.28) + '" height="' + s * 0.08 + '" rx="' + s * 0.02 + '" fill="' + c + '" opacity="0.8"/>';
        },
        note: function (cx, cy, s, c) {
            return '<circle cx="' + (cx - s * 0.1) + '" cy="' + (cy + s * 0.2) + '" r="' + s * 0.1 + '" fill="' + c + '"/>' +
                '<circle cx="' + (cx + s * 0.18) + '" cy="' + (cy + s * 0.14) + '" r="' + s * 0.1 + '" fill="' + c + '"/>' +
                '<line x1="' + (cx - s * 0.0) + '" y1="' + (cy + s * 0.2) + '" x2="' + (cx - s * 0.0) + '" y2="' + (cy - s * 0.28) + '" stroke="' + c + '" stroke-width="' + s * 0.035 + '"/>' +
                '<line x1="' + (cx + s * 0.28) + '" y1="' + (cy + s * 0.14) + '" x2="' + (cx + s * 0.28) + '" y2="' + (cy - s * 0.22) + '" stroke="' + c + '" stroke-width="' + s * 0.035 + '"/>' +
                '<line x1="' + (cx - s * 0.0) + '" y1="' + (cy - s * 0.28) + '" x2="' + (cx + s * 0.28) + '" y2="' + (cy - s * 0.22) + '" stroke="' + c + '" stroke-width="' + s * 0.03 + '"/>';
        },
        shield: function (cx, cy, s, c) {
            var w = s * 0.28, h = s * 0.38;
            return '<path d="M' + cx + ',' + (cy - h) + ' L' + (cx + w) + ',' + (cy - h * 0.55) + ' L' + (cx + w) + ',' + (cy + h * 0.15) + ' Q' + (cx + w) + ',' + (cy + h * 0.7) + ' ' + cx + ',' + (cy + h) + ' Q' + (cx - w) + ',' + (cy + h * 0.7) + ' ' + (cx - w) + ',' + (cy + h * 0.15) + ' L' + (cx - w) + ',' + (cy - h * 0.55) + ' Z" fill="none" stroke="' + c + '" stroke-width="' + s * 0.04 + '"/>' +
                '<path d="M' + cx + ',' + (cy - h * 0.7) + ' L' + (cx + w * 0.65) + ',' + (cy - h * 0.35) + ' L' + (cx + w * 0.65) + ',' + (cy + h * 0.1) + ' Q' + (cx + w * 0.65) + ',' + (cy + h * 0.5) + ' ' + cx + ',' + (cy + h * 0.7) + ' Q' + (cx - w * 0.65) + ',' + (cy + h * 0.5) + ' ' + (cx - w * 0.65) + ',' + (cy + h * 0.1) + ' L' + (cx - w * 0.65) + ',' + (cy - h * 0.35) + ' Z" fill="' + c + '" opacity="0.2"/>';
        },
        heart: function (cx, cy, s, c) {
            var r = s * 0.16;
            return '<path d="M' + cx + ',' + (cy + s * 0.3) + ' Q' + (cx - s * 0.42) + ',' + (cy + s * 0.05) + ' ' + (cx - s * 0.28) + ',' + (cy - s * 0.12) + ' A' + r + ',' + r + ' 0 0,1 ' + cx + ',' + (cy - s * 0.12) + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + s * 0.28) + ',' + (cy - s * 0.12) + ' Q' + (cx + s * 0.42) + ',' + (cy + s * 0.05) + ' ' + cx + ',' + (cy + s * 0.3) + ' Z" fill="' + c + '" opacity="0.8"/>';
        },
        planet: function (cx, cy, s, c) {
            return '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.22 + '" fill="' + c + '" opacity="0.3"/>' +
                '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.22 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.03 + '"/>' +
                '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + s * 0.38 + '" ry="' + s * 0.1 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.025 + '" transform="rotate(-20 ' + cx + ' ' + cy + ')"/>';
        },
        starShape: function (cx, cy, s, c) {
            var outer = s * 0.32, inner = s * 0.14, pts = '';
            for (var i = 0; i < 5; i++) {
                var aOuter = (Math.PI / 2 * -1) + (i * 2 * Math.PI / 5);
                var aInner = aOuter + Math.PI / 5;
                pts += (cx + Math.cos(aOuter) * outer) + ',' + (cy + Math.sin(aOuter) * outer) + ' ';
                pts += (cx + Math.cos(aInner) * inner) + ',' + (cy + Math.sin(aInner) * inner) + ' ';
            }
            return '<polygon points="' + pts.trim() + '" fill="' + c + '" opacity="0.8"/>';
        },
        compass: function (cx, cy, s, c) {
            return '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.3 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.03 + '"/>' +
                '<polygon points="' + cx + ',' + (cy - s * 0.24) + ' ' + (cx + s * 0.06) + ',' + cy + ' ' + cx + ',' + (cy + s * 0.24) + ' ' + (cx - s * 0.06) + ',' + cy + '" fill="' + c + '" opacity="0.7"/>' +
                '<circle cx="' + cx + '" cy="' + cy + '" r="' + s * 0.04 + '" fill="' + c + '"/>';
        },
        chart: function (cx, cy, s, c) {
            var bw = s * 0.1, gap = s * 0.04;
            return '<rect x="' + (cx - bw * 1.5 - gap) + '" y="' + (cy + s * 0.05) + '" width="' + bw + '" height="' + s * 0.25 + '" rx="' + s * 0.02 + '" fill="' + c + '" opacity="0.5"/>' +
                '<rect x="' + (cx - bw * 0.5) + '" y="' + (cy - s * 0.15) + '" width="' + bw + '" height="' + s * 0.45 + '" rx="' + s * 0.02 + '" fill="' + c + '" opacity="0.7"/>' +
                '<rect x="' + (cx + bw * 0.5 + gap) + '" y="' + (cy - s * 0.3) + '" width="' + bw + '" height="' + s * 0.6 + '" rx="' + s * 0.02 + '" fill="' + c + '" opacity="0.9"/>' +
                '<line x1="' + (cx - s * 0.28) + '" y1="' + (cy + s * 0.3) + '" x2="' + (cx + s * 0.28) + '" y2="' + (cy + s * 0.3) + '" stroke="' + c + '" stroke-width="' + s * 0.025 + '"/>';
        },
        book: function (cx, cy, s, c) {
            var w = s * 0.25, h = s * 0.32;
            return '<rect x="' + (cx - w) + '" y="' + (cy - h) + '" width="' + w * 2 + '" height="' + h * 2 + '" rx="' + s * 0.03 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.035 + '"/>' +
                '<line x1="' + cx + '" y1="' + (cy - h) + '" x2="' + cx + '" y2="' + (cy + h) + '" stroke="' + c + '" stroke-width="' + s * 0.025 + '"/>' +
                '<line x1="' + (cx - w + s * 0.06) + '" y1="' + (cy - h * 0.5) + '" x2="' + (cx - s * 0.04) + '" y2="' + (cy - h * 0.5) + '" stroke="' + c + '" stroke-width="' + s * 0.02 + '" opacity="0.4"/>' +
                '<line x1="' + (cx - w + s * 0.06) + '" y1="' + (cy - h * 0.2) + '" x2="' + (cx - s * 0.04) + '" y2="' + (cy - h * 0.2) + '" stroke="' + c + '" stroke-width="' + s * 0.02 + '" opacity="0.4"/>';
        },
        paw: function (cx, cy, s, c) {
            return '<ellipse cx="' + cx + '" cy="' + (cy + s * 0.1) + '" rx="' + s * 0.18 + '" ry="' + s * 0.15 + '" fill="' + c + '" opacity="0.7"/>' +
                '<circle cx="' + (cx - s * 0.16) + '" cy="' + (cy - s * 0.12) + '" r="' + s * 0.08 + '" fill="' + c + '"/>' +
                '<circle cx="' + (cx + s * 0.16) + '" cy="' + (cy - s * 0.12) + '" r="' + s * 0.08 + '" fill="' + c + '"/>' +
                '<circle cx="' + (cx - s * 0.06) + '" cy="' + (cy - s * 0.24) + '" r="' + s * 0.065 + '" fill="' + c + '"/>' +
                '<circle cx="' + (cx + s * 0.06) + '" cy="' + (cy - s * 0.24) + '" r="' + s * 0.065 + '" fill="' + c + '"/>';
        },
        controller: function (cx, cy, s, c) {
            return '<rect x="' + (cx - s * 0.32) + '" y="' + (cy - s * 0.14) + '" width="' + s * 0.64 + '" height="' + s * 0.28 + '" rx="' + s * 0.14 + '" fill="none" stroke="' + c + '" stroke-width="' + s * 0.035 + '"/>' +
                '<rect x="' + (cx - s * 0.2) + '" y="' + (cy - s * 0.035) + '" width="' + s * 0.14 + '" height="' + s * 0.035 + '" rx="' + s * 0.01 + '" fill="' + c + '"/>' +
                '<rect x="' + (cx - s * 0.165) + '" y="' + (cy - s * 0.085) + '" width="' + s * 0.035 + '" height="' + s * 0.14 + '" rx="' + s * 0.01 + '" fill="' + c + '"/>' +
                '<circle cx="' + (cx + s * 0.12) + '" cy="' + (cy - s * 0.04) + '" r="' + s * 0.03 + '" fill="' + c + '"/>' +
                '<circle cx="' + (cx + s * 0.2) + '" cy="' + (cy) + '" r="' + s * 0.03 + '" fill="' + c + '"/>';
        },
        sunIcon: function (cx, cy, s, c) {
            var r = s * 0.16, rays = '';
            for (var i = 0; i < 8; i++) {
                var a = i * Math.PI / 4;
                rays += '<line x1="' + (cx + Math.cos(a) * r * 1.3) + '" y1="' + (cy + Math.sin(a) * r * 1.3) + '" x2="' + (cx + Math.cos(a) * r * 2) + '" y2="' + (cy + Math.sin(a) * r * 2) + '" stroke="' + c + '" stroke-width="' + s * 0.03 + '" stroke-linecap="round"/>';
            }
            return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '" opacity="0.8"/>' + rays;
        },
        snowflake: function (cx, cy, s, c) {
            var lines = '';
            for (var i = 0; i < 6; i++) {
                var a = i * Math.PI / 3;
                var ex = cx + Math.cos(a) * s * 0.3;
                var ey = cy + Math.sin(a) * s * 0.3;
                lines += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ex + '" y2="' + ey + '" stroke="' + c + '" stroke-width="' + s * 0.03 + '" stroke-linecap="round"/>';
                var bx = cx + Math.cos(a) * s * 0.18;
                var by = cy + Math.sin(a) * s * 0.18;
                lines += '<line x1="' + bx + '" y1="' + by + '" x2="' + (bx + Math.cos(a + 0.7) * s * 0.1) + '" y2="' + (by + Math.sin(a + 0.7) * s * 0.1) + '" stroke="' + c + '" stroke-width="' + s * 0.02 + '" stroke-linecap="round"/>';
                lines += '<line x1="' + bx + '" y1="' + by + '" x2="' + (bx + Math.cos(a - 0.7) * s * 0.1) + '" y2="' + (by + Math.sin(a - 0.7) * s * 0.1) + '" stroke="' + c + '" stroke-width="' + s * 0.02 + '" stroke-linecap="round"/>';
            }
            return lines;
        },
        mountain: function (cx, cy, s, c) {
            return '<polygon points="' + cx + ',' + (cy - s * 0.32) + ' ' + (cx + s * 0.36) + ',' + (cy + s * 0.28) + ' ' + (cx - s * 0.36) + ',' + (cy + s * 0.28) + '" fill="' + c + '" opacity="0.7"/>' +
                '<polygon points="' + (cx + s * 0.18) + ',' + (cy - s * 0.14) + ' ' + (cx + s * 0.42) + ',' + (cy + s * 0.28) + ' ' + (cx - s * 0.02) + ',' + (cy + s * 0.28) + '" fill="' + c + '" opacity="0.4"/>' +
                '<polygon points="' + cx + ',' + (cy - s * 0.32) + ' ' + (cx + s * 0.08) + ',' + (cy - s * 0.2) + ' ' + (cx - s * 0.08) + ',' + (cy - s * 0.2) + '" fill="' + c + '" opacity="0.3"/>';
        },
        building: function (cx, cy, s, c) {
            return '<rect x="' + (cx - s * 0.12) + '" y="' + (cy - s * 0.35) + '" width="' + s * 0.24 + '" height="' + s * 0.65 + '" fill="' + c + '" opacity="0.8"/>' +
                '<rect x="' + (cx - s * 0.3) + '" y="' + (cy - s * 0.15) + '" width="' + s * 0.18 + '" height="' + s * 0.45 + '" fill="' + c + '" opacity="0.5"/>' +
                '<rect x="' + (cx + s * 0.12) + '" y="' + (cy - s * 0.05) + '" width="' + s * 0.2 + '" height="' + s * 0.35 + '" fill="' + c + '" opacity="0.6"/>' +
                '<rect x="' + (cx - s * 0.06) + '" y="' + (cy - s * 0.28) + '" width="' + s * 0.05 + '" height="' + s * 0.06 + '" fill="' + c + '" opacity="0.3"/>' +
                '<rect x="' + (cx + s * 0.02) + '" y="' + (cy - s * 0.28) + '" width="' + s * 0.05 + '" height="' + s * 0.06 + '" fill="' + c + '" opacity="0.3"/>';
        }
    };

    /* ------------------------------------------
       UTILITY HELPERS
    ------------------------------------------ */
    function hash(str) {
        var h = 0;
        for (var i = 0; i < str.length; i++) {
            h = ((h << 5) - h + str.charCodeAt(i)) | 0;
        }
        return Math.abs(h);
    }

    function detectCategory(vibeText) {
        var words = vibeText.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/);
        for (var i = 0; i < words.length; i++) {
            if (PALETTES[words[i]]) return words[i];
        }
        for (var j = 0; j < words.length; j++) {
            var keys = Object.keys(PALETTES);
            for (var k = 0; k < keys.length; k++) {
                if (keys[k].indexOf(words[j]) !== -1 || words[j].indexOf(keys[k]) !== -1) return keys[k];
            }
        }
        return null;
    }

    function getPalette(vibeText) {
        var cat = detectCategory(vibeText);
        if (cat && PALETTES[cat]) return PALETTES[cat];
        var h = hash(vibeText);
        var hue = h % 360;
        var hsl = function (hh, s, l) { return 'hsl(' + hh + ',' + s + '%,' + l + '%)'; };
        return {
            pri: hsl(hue, 70, 65),
            sec: hsl((hue + 30) % 360, 65, 55),
            acc: hsl((hue + 60) % 360, 50, 80),
            bg1: hsl(hue, 50, 25),
            bg2: hsl(hue, 60, 12),
            txt: hsl(hue, 20, 92),
            font: 'system-ui, sans-serif'
        };
    }

    function getIconKey(vibeText) {
        var words = vibeText.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/);
        for (var i = 0; i < words.length; i++) {
            if (VIBE_ICONS[words[i]]) return VIBE_ICONS[words[i]];
        }
        return 'geo';
    }

    function getTagline(vibeText) {
        var iconKey = getIconKey(vibeText);
        var list = TAGLINES[iconKey] || TAGLINES.geo;
        return list[hash(vibeText) % list.length];
    }

    function fontSize(text, maxWidth, maxSize) {
        var size = maxSize;
        var ratio = maxWidth / (text.length * maxSize * 0.58);
        if (ratio < 1) size = Math.max(12, Math.floor(maxSize * ratio));
        return size;
    }

    function escapeXml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    /* ------------------------------------------
       LAYOUT GENERATORS
       Each returns full SVG inner markup.
       W=600, H=400
    ------------------------------------------ */
    var W = 600, H = 400;

    var LAYOUTS = [
        /* Layout 0: Centered Vertical */
        function (name, tagline, pal, iconKey) {
            var iconSize = 80;
            var nameFz = fontSize(name, W * 0.75, 38);
            var tagFz = Math.max(11, Math.floor(nameFz * 0.42));
            var iconSvg = ICON_DRAW[iconKey] ? ICON_DRAW[iconKey](W / 2, H * 0.3, iconSize, pal.pri) : '';
            return '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + pal.bg1 + '"/><stop offset="100%" stop-color="' + pal.bg2 + '"/></linearGradient></defs>' +
                '<rect width="' + W + '" height="' + H + '" fill="url(#bg)"/>' +
                iconSvg +
                '<text x="' + W / 2 + '" y="' + H * 0.58 + '" text-anchor="middle" font-size="' + nameFz + '" font-weight="700" fill="' + pal.txt + '" font-family="' + pal.font + '">' + escapeXml(name) + '</text>' +
                '<line x1="' + (W / 2 - nameFz * name.length * 0.15) + '" y1="' + (H * 0.63) + '" x2="' + (W / 2 + nameFz * name.length * 0.15) + '" y2="' + (H * 0.63) + '" stroke="' + pal.pri + '" stroke-width="1.5" opacity="0.6"/>' +
                '<text x="' + W / 2 + '" y="' + H * 0.72 + '" text-anchor="middle" font-size="' + tagFz + '" fill="' + pal.acc + '" font-family="' + pal.font + '" letter-spacing="2">' + escapeXml(tagline.toUpperCase()) + '</text>';
        },

        /* Layout 1: Left Icon Panel */
        function (name, tagline, pal, iconKey) {
            var panelW = W * 0.32;
            var iconSize = 72;
            var nameFz = fontSize(name, (W - panelW) * 0.8, 34);
            var tagFz = Math.max(11, Math.floor(nameFz * 0.42));
            var iconSvg = ICON_DRAW[iconKey] ? ICON_DRAW[iconKey](panelW / 2, H / 2, iconSize, pal.txt) : '';
            return '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + pal.bg2 + '"/><stop offset="100%" stop-color="' + pal.bg1 + '"/></linearGradient>' +
                '<linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + pal.bg1 + '"/><stop offset="100%" stop-color="' + pal.pri + '"/></linearGradient></defs>' +
                '<rect width="' + W + '" height="' + H + '" fill="url(#bg)"/>' +
                '<rect width="' + panelW + '" height="' + H + '" fill="url(#panel)"/>' +
                iconSvg +
                '<text x="' + (panelW + (W - panelW) / 2) + '" y="' + (H * 0.42) + '" text-anchor="middle" font-size="' + nameFz + '" font-weight="700" fill="' + pal.txt + '" font-family="' + pal.font + '">' + escapeXml(name) + '</text>' +
                '<line x1="' + (panelW + 30) + '" y1="' + (H * 0.50) + '" x2="' + (W - 30) + '" y2="' + (H * 0.50) + '" stroke="' + pal.pri + '" stroke-width="1" opacity="0.4"/>' +
                '<text x="' + (panelW + (W - panelW) / 2) + '" y="' + (H * 0.60) + '" text-anchor="middle" font-size="' + tagFz + '" fill="' + pal.acc + '" font-family="' + pal.font + '" letter-spacing="1.5">' + escapeXml(tagline.toUpperCase()) + '</text>';
        },

        /* Layout 2: Badge / Circular */
        function (name, tagline, pal, iconKey) {
            var cr = Math.min(W, H) * 0.4;
            var iconSize = 60;
            var nameFz = fontSize(name, cr * 1.3, 28);
            var tagFz = Math.max(10, Math.floor(nameFz * 0.45));
            var iconSvg = ICON_DRAW[iconKey] ? ICON_DRAW[iconKey](W / 2, H / 2 - cr * 0.22, iconSize, pal.pri) : '';
            return '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + pal.bg2 + '"/><stop offset="100%" stop-color="' + pal.bg1 + '"/></linearGradient></defs>' +
                '<rect width="' + W + '" height="' + H + '" fill="url(#bg)"/>' +
                '<circle cx="' + W / 2 + '" cy="' + H / 2 + '" r="' + cr + '" fill="none" stroke="' + pal.pri + '" stroke-width="2.5" opacity="0.5"/>' +
                '<circle cx="' + W / 2 + '" cy="' + H / 2 + '" r="' + (cr - 8) + '" fill="none" stroke="' + pal.pri + '" stroke-width="0.8" opacity="0.3"/>' +
                iconSvg +
                '<text x="' + W / 2 + '" y="' + (H / 2 + cr * 0.12) + '" text-anchor="middle" font-size="' + nameFz + '" font-weight="700" fill="' + pal.txt + '" font-family="' + pal.font + '">' + escapeXml(name) + '</text>' +
                '<text x="' + W / 2 + '" y="' + (H / 2 + cr * 0.34) + '" text-anchor="middle" font-size="' + tagFz + '" fill="' + pal.acc + '" font-family="' + pal.font + '" letter-spacing="1.5">' + escapeXml(tagline.toUpperCase()) + '</text>';
        },

        /* Layout 3: Modern — Top Bar Accent */
        function (name, tagline, pal, iconKey) {
            var barH = 8;
            var iconSize = 70;
            var nameFz = fontSize(name, W * 0.8, 40);
            var tagFz = Math.max(11, Math.floor(nameFz * 0.4));
            var iconSvg = ICON_DRAW[iconKey] ? ICON_DRAW[iconKey](W / 2, H * 0.34, iconSize, pal.pri) : '';
            return '<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + pal.bg1 + '"/><stop offset="100%" stop-color="' + pal.bg2 + '"/></linearGradient>' +
                '<linearGradient id="bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="' + pal.pri + '"/><stop offset="100%" stop-color="' + pal.sec + '"/></linearGradient></defs>' +
                '<rect width="' + W + '" height="' + H + '" fill="url(#bg)"/>' +
                '<rect width="' + W + '" height="' + barH + '" fill="url(#bar)"/>' +
                iconSvg +
                '<text x="' + W / 2 + '" y="' + H * 0.58 + '" text-anchor="middle" font-size="' + nameFz + '" font-weight="700" fill="' + pal.txt + '" font-family="' + pal.font + '">' + escapeXml(name) + '</text>' +
                '<text x="' + W / 2 + '" y="' + H * 0.70 + '" text-anchor="middle" font-size="' + tagFz + '" fill="' + pal.acc + '" font-family="' + pal.font + '" letter-spacing="2">' + escapeXml(tagline.toUpperCase()) + '</text>' +
                '<rect x="' + (W / 2 - 30) + '" y="' + (H - barH) + '" width="60" height="' + barH + '" fill="url(#bar)" opacity="0.5"/>';
        },

        /* Layout 4: Bold Watermark */
        function (name, tagline, pal, iconKey) {
            var iconSize = 160;
            var nameFz = fontSize(name, W * 0.8, 42);
            var tagFz = Math.max(11, Math.floor(nameFz * 0.4));
            var iconSvg = ICON_DRAW[iconKey] ? ICON_DRAW[iconKey](W / 2, H / 2, iconSize, pal.pri) : '';
            return '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + pal.bg1 + '"/><stop offset="100%" stop-color="' + pal.bg2 + '"/></linearGradient></defs>' +
                '<rect width="' + W + '" height="' + H + '" fill="url(#bg)"/>' +
                '<g opacity="0.1">' + iconSvg + '</g>' +
                '<text x="' + W / 2 + '" y="' + (H * 0.48) + '" text-anchor="middle" font-size="' + nameFz + '" font-weight="800" fill="' + pal.txt + '" font-family="' + pal.font + '">' + escapeXml(name) + '</text>' +
                '<line x1="' + (W * 0.3) + '" y1="' + (H * 0.535) + '" x2="' + (W * 0.7) + '" y2="' + (H * 0.535) + '" stroke="' + pal.pri + '" stroke-width="2" opacity="0.6"/>' +
                '<text x="' + W / 2 + '" y="' + (H * 0.63) + '" text-anchor="middle" font-size="' + tagFz + '" fill="' + pal.acc + '" font-family="' + pal.font + '" letter-spacing="3">' + escapeXml(tagline.toUpperCase()) + '</text>';
        }
    ];

    /* ------------------------------------------
       STATE
    ------------------------------------------ */
    var currentLayout = -1;

    /* ------------------------------------------
       MAIN GENERATION
    ------------------------------------------ */
    function generate(forceLayout) {
        var nameInput = document.getElementById('businessName');
        var vibeInput = document.getElementById('vibe');
        var errEl = document.getElementById('errorMsg');
        var outSection = document.getElementById('outputSection');
        var container = document.getElementById('logoContainer');
        var strip = document.getElementById('paletteStrip');

        var name = (nameInput.value || '').trim();
        var vibe = (vibeInput.value || '').trim();

        errEl.textContent = '';

        if (!name && !vibe) {
            errEl.textContent = 'Please enter a business name and vibe.';
            return;
        }
        if (!name) {
            errEl.textContent = 'Please enter a business name.';
            return;
        }
        if (!vibe) {
            errEl.textContent = 'Please enter a vibe or style keyword.';
            return;
        }

        var pal = getPalette(vibe);
        var iconKey = getIconKey(vibe);
        var tagline = getTagline(vibe);

        if (typeof forceLayout === 'number') {
            currentLayout = forceLayout;
        } else {
            currentLayout = hash(name + vibe) % LAYOUTS.length;
        }

        var inner = LAYOUTS[currentLayout](name, tagline, pal, iconKey);
        var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" style="font-family:' + pal.font + '">' + inner + '</svg>';

        container.innerHTML = svg;

        strip.innerHTML = '';
        var colors = [pal.bg1, pal.bg2, pal.pri, pal.sec, pal.acc, pal.txt];
        colors.forEach(function (c) {
            var sw = document.createElement('span');
            sw.className = 'swatch';
            sw.style.background = c;
            sw.title = c;
            strip.appendChild(sw);
        });

        outSection.classList.remove('hidden');
    }

    /* ------------------------------------------
       DOWNLOAD AS PNG
    ------------------------------------------ */
    function downloadPNG() {
        var svgEl = document.querySelector('#logoContainer svg');
        if (!svgEl) return;

        var clone = svgEl.cloneNode(true);
        clone.setAttribute('width', W * 2);
        clone.setAttribute('height', H * 2);

        var data = new XMLSerializer().serializeToString(clone);
        var encoded = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(data)));

        var canvas = document.createElement('canvas');
        canvas.width = W * 2;
        canvas.height = H * 2;
        var ctx = canvas.getContext('2d');

        var img = new Image();
        img.onload = function () {
            ctx.drawImage(img, 0, 0, W * 2, H * 2);
            var link = document.createElement('a');
            link.download = 'logo.png';
            link.href = canvas.toDataURL('image/png');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        };
        img.onerror = function () {
            alert('Could not export PNG. Please try a different browser.');
        };
        img.src = encoded;
    }

    /* ------------------------------------------
       EVENT WIRING
    ------------------------------------------ */
    document.addEventListener('DOMContentLoaded', function () {
        document.getElementById('generateBtn').addEventListener('click', function () {
            generate();
        });

        document.getElementById('downloadBtn').addEventListener('click', downloadPNG);

        document.getElementById('regenerateBtn').addEventListener('click', function () {
            var next = (currentLayout + 1) % LAYOUTS.length;
            generate(next);
        });

        document.getElementById('businessName').addEventListener('keydown', function (e) {
            if (e.key === 'Enter') generate();
        });
        document.getElementById('vibe').addEventListener('keydown', function (e) {
            if (e.key === 'Enter') generate();
        });
    });

})();
