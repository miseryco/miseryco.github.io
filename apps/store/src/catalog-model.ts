export const categories = [
	{ id: 'apps', label: 'Mac apps' },
	{ id: 'presets', label: 'Preset banks' },
	{ id: 'goods', label: 'Physical goods' },
] as const;

export type Category = typeof categories[number]['id'];

export type ProductMedia =
	| { kind: 'image'; src: string; srcSet?: string; alt: string; width: number; height: number; treatment: 'swivel' | 'syphon' | 'toolkit' | 'photo' }
	| { kind: 'cover'; palette: 'moss' | 'clay' | 'violet'; title: string; edition: string };

export type Product = {
	id: string;
	name: string;
	category: Category;
	format: string;
	summary: string;
	media: ProductMedia;
} & (
	| { status: 'listed'; destination: { href: string; label: string } }
	| { status: 'placeholder'; details: readonly string[] }
);
