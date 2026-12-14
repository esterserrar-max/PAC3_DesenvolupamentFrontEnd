# PAC3 - Desenvolupament Front-End

* Login UOC: eserrarod 
* Nom i Cogonoms: Ester Serra Rodriguez

# Breu descripció de la PAC3:
- Per a les imatges dels productes s'ha fet servir una URL externa de la web Unsplash.
- En l'exercici 2 es declara dos `<p>` diferents per tal de poder mostrar que si 
un objecte està en stock es mostri en verd el preu, i sinó en vermell. Tanmateix, en l'exercici 3 s'ha unificat en un `<p>` juntament amb `<ngClass>`. D'aquesta manera, el codi queda més net al no duplicar-se. També, s'ha afegit al final del codi,`@if` i `@else`, per a que no es mostrin els botons ni la quantitat quan no hi ha estoc i que es mostri `Sense estoc` perque quedi clar per l'usuari. 
- Ús de `<ngClass>` per resaltar el color de fons d'un article que està en venta perquè es fa servir per canviar-ne la classe CSS sense duplicar l'estructura del component. 
- L'exercici 4 s'ha modificat com a centre de dades el ArticleList, el qual és el component pare, conté la llista dels article i és qui actualitza la seva quantitat. La modificació de la quantitat es realitza de fill a pare amb `@Output` i `quantityChange = new EventEmitter<ArticleQuantityChange>();` A més a més, s'ha afegit `changeDetection: ChangeDetectionStrategy.OnPush` dins de `@Component` per limitar les revisions de canvis del component. Per acabar, s'ha afegit la propietat `id` al model Article i perquè `onQuantityChange(event: ArticleQuantityChange): void` identifiqui quin article s'ha modificat i n'actualitzi `quantityInCart` creant un nou array amb `.map(...)`. 
- L'exercici 5 s'ha creat un nou component amb Angular CLI, des d'on el fitxer de navbar.ts s'ha configurat els enllaços i les seccions. També, es declara un Output/EventEmitter per comunicar al pare quina secció s'ha triat en fer click. I s'utilitza un `@for` i `track` per recorrer la llista dels enllaços i gestionar-ne quin s'ha clicat. 
-L'exercici 6 s'ha creat el formulari template-driven, on en l'arxiu article-new-template.ts es configura la seva interfície, components i la creació d'un objecte buit inicial. En l'arxiu article-new-template.html és on es configura el formulari utilitzant el `articleForm="ngForm" (ngSubmit)="onSubmit()"`  amb form i s'enllacen els camps amb `[(ngModel)]` sobre les propietats d'article i es mostren amb `@if` els missatges d'error (required i pattern) segons l'estat del control i del formulari.
