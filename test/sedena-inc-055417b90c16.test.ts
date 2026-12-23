import { expect, it } from 'vitest';
import { parse, render } from '../src/';

it('handles unmatched closing tag with no prior tags', async () => {
	const output = await render(parse('</div>'));
	expect(output).toEqual('');
});
