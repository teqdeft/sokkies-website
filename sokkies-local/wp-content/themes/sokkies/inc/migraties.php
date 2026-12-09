<?php
/**
 * Databasewijzigingen die de code nodig heeft, als eenmalige stappen in code.
 *
 * AANLEIDING (8 december 2026): om nieuwe formulierkeuzes live te krijgen
 * werd een lokale database-export in live geïmporteerd. Die export bevatte
 * de inzendingen tot 01:11 die nacht, dus alles wat er daarna op live was
 * binnengekomen verdween uit WordPress, tot 12:12 aan toe. Een database
 * overzetten neemt nu eenmaal ALLES mee, ook de inzendingen en de inhoud die
 * de klant op live bijhoudt.
 *
 * DE AFSPRAAK SINDSDIEN: live is de enige echte database en wordt nooit
 * overschreven. Wat de code van de database verwacht (een keuze in een
 * formulier, een veldinstelling, een koppeling waar een template op leunt)
 * komt als stap in dit bestand. Zo'n stap reist met de git-push mee naar dev
 * en live, draait daar één keer bij de eerste paginaweergave en raakt alleen
 * wat hij moet raken. Kleine redactionele dingen (een label, een mailtekst)
 * mogen nog steeds met de hand in het live beheer.
 *
 * EEN STAP TOEVOEGEN:
 *   1. Voeg onderaan sokkies_migraties() een nieuw nummer toe. Wijzig of
 *      hernummer NOOIT een stap die al ergens gedraaid heeft: een site die
 *      stap 4 al deed, slaat hem over en ziet je wijziging dus nooit.
 *   2. Maak de stap herhaalbaar: eerst kijken of het al zo is, en dan niets
 *      doen. Een stap kan op een andere omgeving een andere begintoestand
 *      tegenkomen.
 *   3. Laad lokaal een pagina. De stap draait dan meteen; controleer het
 *      resultaat in het beheer of in de optie sokkies_migratie_log.
 *   4. Committen en pushen. Dev en live doen de stap zelf.
 *
 * Geeft een stap een fout, dan wordt het versienummer niet opgehoogd, toont
 * het beheer een melding aan beheerders en volgt een uur later een nieuwe
 * poging. De stappen erna wachten tot deze gelukt is, want ze kunnen erop
 * voortbouwen.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * De stappen, in volgorde.
 *
 * Elke stap geeft een korte tekst terug over wat er gebeurde (ook als er
 * niets te doen was), of een WP_Error als het niet lukte.
 *
 * @return array<int, array{wat: string, doen: callable}>
 */
function sokkies_migraties() {
	return array(
		/* Stap 1 t/m 3 zijn de wijzigingen van 8 december 2026 (Figma
		   "site updates"). Op live en lokaal stonden ze er al, daar doen ze
		   dus niets. Dev mist ze nog en wordt zo bijgewerkt. */
		1 => array(
			'wat'  => 'Offerte — website: keuzes "Anti-slip / yoga & pilates" en "Zorg" achteraan bij de soktypes',
			'doen' => function () {
				return sokkies_migratie_keuzes( sokkies_offerte_form_id(), 'of-soktypes', array( 'Anti-slip / yoga & pilates', 'Zorg' ) );
			},
		),
		2 => array(
			'wat'  => 'Sample — website: dezelfde twee keuzes achteraan bij de soktypes',
			'doen' => function () {
				return sokkies_migratie_keuzes( sokkies_sample_form_id(), 'of-soktypes', array( 'Anti-slip / yoga & pilates', 'Zorg' ) );
			},
		),
		3 => array(
			'wat'  => 'Soktypes koppelen aan hun keuze in de formulieren (alleen waar nog niets gekoppeld is)',
			'doen' => function () {
				return sokkies_migratie_soktype_keuzes( array(
					'reguliere-sokken'    => 'Regulier',
					'sportsokken'         => 'Sport',
					'bamboesokken'        => 'Bamboe',
					'kerstsokken'         => 'Kerst',
					'yoga-pilates-sokken' => 'Anti-slip / yoga & pilates',
					'antislipsokken'      => 'Anti-slip / yoga & pilates',
					'werksokken'          => 'Werk',
					'wielersokken'        => 'Wieler',
					'babysokken'          => 'Baby sokken',
					'zorgsokken'          => 'Zorg',
					'skisokken'           => 'Ski',
					'huissokken'          => 'Huissokken',
				) );
			},
		),
		/* Stap 4 en 5: SVG, WebP en Word toestaan in de uploadvelden
		   (2026-12-09, vraag Rick). De inhoudscontrole en de veilige
		   aflevering van SVG staan in inc/upload-bestandstypes.php. */
		4 => array(
			'wat'  => 'Uploadveld offerte en sample: svg, webp, doc en docx toestaan',
			'doen' => function () {
				$offerte = sokkies_migratie_extensies( sokkies_offerte_form_id(), 'of-upload', array( 'svg', 'webp', 'doc', 'docx' ) );
				if ( is_wp_error( $offerte ) ) {
					return $offerte;
				}
				$sample = sokkies_migratie_extensies( sokkies_sample_form_id(), 'of-upload', array( 'svg', 'webp', 'doc', 'docx' ) );
				if ( is_wp_error( $sample ) ) {
					return $sample;
				}
				return $offerte . ' ' . $sample;
			},
		),
		5 => array(
			'wat'  => 'Uploadmap Gravity Forms: .htaccess opnieuw schrijven, met de SVG-regels erbij',
			'doen' => function () {
				if ( ! class_exists( 'GFCommon' ) || ! class_exists( 'GFFormsModel' ) ) {
					return new WP_Error( 'sokkies_migratie', 'Gravity Forms is niet actief.' );
				}
				$bestand = GFFormsModel::get_upload_root() . '.htaccess';
				GFCommon::add_htaccess_file();
				$inhoud = is_readable( $bestand ) ? (string) file_get_contents( $bestand ) : ''; // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
				if ( false === strpos( $inhoud, 'svgz?' ) ) {
					return new WP_Error( 'sokkies_migratie', 'De SVG-regels staan niet in ' . $bestand . ' (map niet schrijfbaar?).' );
				}
				return 'SVG-regels staan in ' . $bestand . '.';
			},
		),
	);
}

/**
 * Draait de stappen die op deze site nog niet gedraaid hebben.
 *
 * Op een normale paginaweergave is dit één (autoloaded) optie-lookup. Het
 * argument is er voor het testen; WordPress geeft op 'init' niets mee.
 *
 * @param array|null $stappen Andere stappen dan sokkies_migraties().
 */
function sokkies_migraties_draaien( $stappen = null ) {
	if ( wp_installing() ) {
		return;
	}
	$stappen = is_array( $stappen ) ? $stappen : sokkies_migraties();
	if ( ! $stappen ) {
		return;
	}
	ksort( $stappen );
	$gedaan = (int) get_option( 'sokkies_migratie_versie', 0 );
	if ( $gedaan >= max( array_keys( $stappen ) ) ) {
		return;
	}
	if ( get_transient( 'sokkies_migratie_wacht' ) ) {
		return; // een eerdere poging mislukte; even wachten
	}

	/* Slot tegen twee verzoeken die tegelijk beginnen: add_option() mislukt
	   als de optie al bestaat. Een slot ouder dan vijf minuten is van een
	   verzoek dat halverwege is gestorven en mag worden overgenomen. */
	if ( ! add_option( 'sokkies_migratie_slot', time(), '', false ) ) {
		if ( time() - (int) get_option( 'sokkies_migratie_slot' ) < 300 ) {
			return;
		}
		update_option( 'sokkies_migratie_slot', time(), false );
	}

	try {
		foreach ( $stappen as $nr => $stap ) {
			$nr = (int) $nr;
			if ( $nr <= $gedaan ) {
				continue;
			}
			try {
				$uitkomst = call_user_func( $stap['doen'] );
			} catch ( \Throwable $e ) {
				$uitkomst = new WP_Error( 'sokkies_migratie_crash', $e->getMessage() );
			}
			if ( is_wp_error( $uitkomst ) ) {
				sokkies_migratie_log( $nr, 'fout', $uitkomst->get_error_message() );
				set_transient(
					'sokkies_migratie_wacht',
					array( 'nr' => $nr, 'wat' => $stap['wat'], 'fout' => $uitkomst->get_error_message() ),
					HOUR_IN_SECONDS
				);
				return;
			}
			update_option( 'sokkies_migratie_versie', $nr, true );
			$gedaan = $nr;
			sokkies_migratie_log( $nr, 'ok', is_string( $uitkomst ) ? $uitkomst : 'gedaan' );
		}
	} finally {
		delete_option( 'sokkies_migratie_slot' );
	}
}
add_action( 'init', 'sokkies_migraties_draaien', 99 );

/** Schrijft naar debug.log en houdt de laatste 30 regels bij in een optie. */
function sokkies_migratie_log( $nr, $status, $tekst ) {
	error_log( sprintf( '[sokkies-migratie] stap %d %s: %s', $nr, $status, $tekst ) );
	$log = get_option( 'sokkies_migratie_log', array() );
	$log = is_array( $log ) ? $log : array();
	array_unshift( $log, array(
		'tijd'   => gmdate( 'Y-m-d H:i:s' ),
		'stap'   => (int) $nr,
		'status' => $status,
		'tekst'  => $tekst,
	) );
	update_option( 'sokkies_migratie_log', array_slice( $log, 0, 30 ), false );
}

/** Melding in het beheer zolang een stap niet lukt. */
add_action( 'admin_notices', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$wacht = get_transient( 'sokkies_migratie_wacht' );
	if ( ! is_array( $wacht ) ) {
		return;
	}
	printf(
		'<div class="notice notice-error"><p><strong>Formulier-update stap %d is niet gelukt.</strong> %s</p><p>Fout: %s</p><p>Over een uur volgt vanzelf een nieuwe poging. De stappen staan in het thema, in inc/migraties.php.</p></div>',
		(int) $wacht['nr'],
		esc_html( $wacht['wat'] ),
		esc_html( $wacht['fout'] )
	);
} );

/**
 * Voegt keuzes achteraan toe aan een keuzeveld van een Gravity Form, voor
 * zover ze er nog niet in staan. Bestaande keuzes en hun volgorde blijven
 * precies zoals ze zijn.
 *
 * ACHTERAAN, en dat is geen voorkeur: een checkboxveld nummert zijn
 * invoervelden op positie. Een keuze ertussen schuift de nummers van alle
 * keuzes erna op, en daarmee de betekenis van oude inzendingen en de velden
 * die Zapier doorstuurt. De volgorde op het scherm regelt de code.
 *
 * @param int    $form_id Formulier-ID (0 = niet gevonden).
 * @param string $css     cssClass waaraan het veld herkend wordt.
 * @param array  $keuzes  Waarden; of waarde => tekst als die verschillen.
 * @return string|WP_Error
 */
function sokkies_migratie_keuzes( $form_id, $css, array $keuzes ) {
	$gevonden = sokkies_migratie_veld( $form_id, $css );
	if ( is_wp_error( $gevonden ) ) {
		return $gevonden;
	}
	list( $form, $veld ) = $gevonden;

	$toegevoegd = sokkies_migratie_keuzes_in_veld( $veld, $keuzes );
	if ( is_wp_error( $toegevoegd ) ) {
		return $toegevoegd;
	}
	if ( ! $toegevoegd ) {
		return sprintf( '%s: alle keuzes stonden er al, niets gewijzigd.', $form['title'] );
	}

	$opgeslagen = sokkies_migratie_formulier_opslaan( $form );
	if ( is_wp_error( $opgeslagen ) ) {
		return $opgeslagen;
	}
	return sprintf( '%s: toegevoegd %s.', $form['title'], implode( ', ', $toegevoegd ) );
}

/**
 * Voegt bestandsextensies toe aan de instelling "Toegestane bestandstypes"
 * van een uploadveld. Haalt er nooit een weg: wat er staat, blijft staan.
 *
 * @param int      $form_id Formulier-ID (0 = niet gevonden).
 * @param string   $css     cssClass waaraan het veld herkend wordt.
 * @param string[] $erbij   Extensies zonder punt.
 * @return string|WP_Error
 */
function sokkies_migratie_extensies( $form_id, $css, array $erbij ) {
	$gevonden = sokkies_migratie_veld( $form_id, $css );
	if ( is_wp_error( $gevonden ) ) {
		return $gevonden;
	}
	list( $form, $veld ) = $gevonden;
	if ( 'fileupload' !== $veld->type ) {
		return new WP_Error( 'sokkies_migratie', sprintf( 'Het veld "%s" in "%s" is geen uploadveld.', $css, $form['title'] ) );
	}

	$toegevoegd = sokkies_migratie_extensies_in_veld( $veld, $erbij );
	if ( ! $toegevoegd ) {
		return sprintf( '%s: alle bestandstypes stonden er al, niets gewijzigd.', $form['title'] );
	}

	$opgeslagen = sokkies_migratie_formulier_opslaan( $form );
	if ( is_wp_error( $opgeslagen ) ) {
		return $opgeslagen;
	}
	return sprintf( '%s: toegevoegd %s.', $form['title'], implode( ', ', $toegevoegd ) );
}

/**
 * Het eigenlijke toevoegen van extensies, los van het opslaan.
 *
 * Achteraan, in de schrijfwijze van GF (kleine letters, komma zonder
 * spatie). Een LEGE instelling blijft leeg: dan staat GF elk type toe dat
 * WordPress kent, en een lijst zou dat juist inperken.
 *
 * @param GF_Field $veld  Wordt aangepast.
 * @param string[] $erbij Extensies zonder punt.
 * @return string[] De toegevoegde extensies.
 */
function sokkies_migratie_extensies_in_veld( $veld, array $erbij ) {
	$bestaand = array_values( array_filter( array_map(
		function ( $e ) {
			return strtolower( trim( ltrim( trim( $e ), '.' ) ) );
		},
		explode( ',', (string) $veld->allowedExtensions )
	) ) );
	if ( ! $bestaand ) {
		return array();
	}

	$toegevoegd = array();
	foreach ( $erbij as $ext ) {
		$ext = strtolower( ltrim( trim( $ext ), '.' ) );
		if ( '' === $ext || in_array( $ext, $bestaand, true ) ) {
			continue;
		}
		$bestaand[]   = $ext;
		$toegevoegd[] = $ext;
	}
	if ( $toegevoegd ) {
		$veld->allowedExtensions = implode( ',', $bestaand );
	}
	return $toegevoegd;
}

/**
 * Zoekt een formulier en daarin het veld met een bepaalde cssClass.
 *
 * @param int    $form_id Formulier-ID (0 = niet gevonden).
 * @param string $css     cssClass waaraan het veld herkend wordt.
 * @return array{0: array, 1: GF_Field}|WP_Error Het formulier en het veld
 *         (een object, dus aanpassingen eraan zitten ook in het formulier).
 */
function sokkies_migratie_veld( $form_id, $css ) {
	if ( ! class_exists( 'GFAPI' ) ) {
		return new WP_Error( 'sokkies_migratie', 'Gravity Forms is niet actief.' );
	}
	$form = $form_id ? GFAPI::get_form( (int) $form_id ) : false;
	if ( ! $form ) {
		return new WP_Error( 'sokkies_migratie', 'Het formulier is niet gevonden.' );
	}
	foreach ( $form['fields'] as $v ) {
		if ( sokkies_offerte_is_veld( $v, $css ) ) {
			return array( $form, $v );
		}
	}
	return new WP_Error( 'sokkies_migratie', sprintf( 'Geen veld met de class "%s" in "%s".', $css, $form['title'] ) );
}

/**
 * Slaat een formulier op.
 *
 * GFAPI::update_form() zette eerder de foutmeldingplaatsing van het
 * offerteformulier terug (zie CLAUDE.md), dus die controleren we na.
 *
 * @param array $form Het aangepaste formulier.
 * @return true|WP_Error
 */
function sokkies_migratie_formulier_opslaan( array $form ) {
	$plaatsing = $form['validationPlacement'] ?? null;
	$resultaat = GFAPI::update_form( $form );
	if ( is_wp_error( $resultaat ) ) {
		return $resultaat;
	}
	$na = GFAPI::get_form( (int) $form['id'] );
	if ( $plaatsing && ( $na['validationPlacement'] ?? '' ) !== $plaatsing ) {
		$na['validationPlacement'] = $plaatsing;
		GFAPI::update_form( $na );
	}
	return true;
}

/**
 * Het eigenlijke toevoegen, los van het opslaan zodat het te testen is.
 *
 * @param GF_Field $veld   Wordt aangepast.
 * @param array    $keuzes Waarden; of waarde => tekst.
 * @return string[]|WP_Error De toegevoegde waarden.
 */
function sokkies_migratie_keuzes_in_veld( $veld, array $keuzes ) {
	$type = $veld->get_input_type();
	if ( ! in_array( $type, array( 'checkbox', 'radio', 'select' ), true ) ) {
		return new WP_Error( 'sokkies_migratie', sprintf( 'Veldtype "%s" wordt niet ondersteund.', $type ) );
	}

	$bestaand = array();
	foreach ( (array) $veld->choices as $c ) {
		$bestaand[ sokkies_offerte_keuzetekst( $c['value'] ?? '' ) ] = true;
	}

	$choices    = (array) $veld->choices;
	$inputs     = is_array( $veld->inputs ) ? $veld->inputs : array();
	$toegevoegd = array();
	foreach ( $keuzes as $sleutel => $tekst ) {
		$waarde = is_string( $sleutel ) ? $sleutel : $tekst;
		if ( isset( $bestaand[ sokkies_offerte_keuzetekst( $waarde ) ] ) ) {
			continue;
		}
		$choices[] = array(
			'text'       => $tekst,
			'value'      => $waarde,
			'isSelected' => false,
			'price'      => '',
		);
		if ( 'checkbox' === $type ) {
			// Zelfde regel als de formuliereditor van Gravity Forms
			// (InsertFieldForChoice): laatste nummer + 1, en een nummer dat
			// op 0 eindigt overslaan (5.10 zou anders botsen met 5.1).
			$n = 1;
			if ( $inputs ) {
				$laatste = end( $inputs );
				$n       = (int) substr( strrchr( (string) $laatste['id'], '.' ), 1 ) + 1;
				if ( 0 === $n % 10 ) {
					$n++;
				}
			}
			$inputs[] = array(
				'id'    => $veld->id . '.' . $n,
				'label' => $tekst,
				'name'  => '',
			);
		}
		$bestaand[ sokkies_offerte_keuzetekst( $waarde ) ] = true;
		$toegevoegd[] = $waarde;
	}

	$veld->choices = $choices;
	if ( 'checkbox' === $type ) {
		$veld->inputs = $inputs;
	}
	return $toegevoegd;
}

/**
 * Koppelt soktypes aan hun keuze in de formulieren ("Keuze in de
 * formulieren" op het soktype). Alleen waar nog niets gekoppeld is: een
 * bewuste andere keuze van de redacteur blijft staan. Een soktype dat op
 * deze site niet bestaat wordt overgeslagen.
 *
 * @param array $koppelingen slug => keuzewaarde.
 * @return string|WP_Error
 */
function sokkies_migratie_soktype_keuzes( array $koppelingen ) {
	if ( ! function_exists( 'update_field' ) ) {
		return new WP_Error( 'sokkies_migratie', 'ACF is niet actief.' );
	}
	$gezet = array();
	$stond = 0;
	$mist  = array();
	foreach ( $koppelingen as $slug => $waarde ) {
		$posts = get_posts( array(
			'post_type'   => 'sokkies_soktype',
			'name'        => $slug,
			'post_status' => array( 'publish', 'draft', 'pending', 'private', 'future' ),
			'numberposts' => 1,
		) );
		if ( ! $posts ) {
			$mist[] = $slug;
			continue;
		}
		$id = $posts[0]->ID;
		if ( '' !== trim( (string) get_post_meta( $id, 'formulier_keuze', true ) ) ) {
			$stond++;
			continue;
		}
		update_field( 'field_soktype_formulier_keuze', $waarde, $id );
		$gezet[] = $slug;
	}
	return sprintf(
		'gekoppeld: %s; stond al: %d; niet op deze site: %s.',
		$gezet ? implode( ', ', $gezet ) : 'geen',
		$stond,
		$mist ? implode( ', ', $mist ) : 'geen'
	);
}
