import {
  BarreChordStyle,
  ChordStyle,
  Finger,
  FretLabelFormat,
  FretLabelPosition,
  Orientation,
  Shape,
  SVGuitarChord,
} from '../src/svguitar'
import { saveSvg, setUpSvgDom } from './testutils'

describe('SVGuitarChord', () => {
  let container: HTMLElement
  let svguitar: SVGuitarChord

  beforeEach(() => {
    // create a fresh DOM for every test so that each test renders into its own,
    // empty container
    container = setUpSvgDom().documentElement
    svguitar = new SVGuitarChord(container)
  })

  it('Should create an instance of the SVGuitarChord class', () => {
    expect(svguitar).toBeTruthy()
  })
  it('Should completely remove the diagram from the DOM when removing', () => {
    // given
    svguitar.draw()

    // when
    svguitar.remove()

    // then
    expect(container.querySelector('svg')).toBeNull()
  })

  it('Should render an svg of an arbitrary chord', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, '1'],
          [2, 1, '2'],
          [3, 2, '3'],
          [4, 0], // fret 0 = open string
          [5, 'x'], // fret x = muted string
        ],
        barres: [
          {
            fret: 3,
            fromString: 4,
            toString: 1,
            text: 'B',
          },
        ],
      })
      .configure({
        position: 5,
        tuning: ['1', '2', '3', '4', '5', '6'],
        strings: 5,
        frets: 6,
        title: 'Amaj7',
      })
      .draw()

    saveSvg('arbitrary chord', container.outerHTML)
  })

  it('Should render an svg of an arbitrary chord in handdrawn style', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, '1'],
          [2, 1, '2'],
          [3, 2, '3'],
          [4, 0], // fret 0 = open string
          [5, 'x'], // fret x = muted string
        ],
        barres: [
          {
            fret: 3,
            fromString: 4,
            toString: 1,
            text: 'B',
          },
        ],
      })
      .configure({
        position: 5,
        tuning: ['1', '2', '3', '4', '5', '6'],
        strings: 5,
        frets: 6,
        title: 'Amaj7',
        style: ChordStyle.handdrawn,
      })
      .draw()

    saveSvg('arbitrary chord handdrawn', container.outerHTML)
  })

  it('Should render an svg of a horizontal chart', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, '1'],
          [2, 1, '2'],
          [3, 2, '3'],
          [4, 0], // fret 0 = open string
          [5, 'x'], // fret x = muted string
        ],
        barres: [
          {
            fret: 3,
            fromString: 4,
            toString: 1,
            text: 'B',
          },
        ],
      })
      .configure({
        position: 5,
        tuning: ['1', '2', '3', '4', '5', '6'],
        orientation: Orientation.horizontal,
        strings: 5,
        frets: 6,
        title: 'Amaj7',
      })
      .draw()

    saveSvg('horizontal chord', container.outerHTML)
  })

  describe('left-handed', () => {
    const leftHandedChord = {
      fingers: [
        [2, 2, '1'],
        [3, 3, '3'],
        [4, 3, '4'],
        [6, 'x'],
        [5, 0, 'A'],
      ] as Finger[],
      barres: [{ fromString: 5, toString: 1, fret: 1, text: '1' }],
      title: 'Bm/A',
      position: 2,
    }

    const leftHandedSettings = {
      leftHanded: true,
      tuning: ['E', 'A', 'D', 'G', 'B', 'E'],
      watermark: 'left-handed',
    }

    it('Should render a left-handed vertical chord', () => {
      svguitar
        .chord(leftHandedChord)
        .configure({ ...leftHandedSettings, orientation: Orientation.vertical })
        .draw()

      saveSvg('left handed vertical', container.outerHTML)
    })

    it('Should render a left-handed horizontal chord', () => {
      svguitar
        .chord(leftHandedChord)
        .configure({ ...leftHandedSettings, orientation: Orientation.horizontal })
        .draw()

      saveSvg('left handed horizontal', container.outerHTML)
    })

    it('Should render left-handed vertical arc barre chords', () => {
      svguitar
        .chord(leftHandedChord)
        .configure({
          ...leftHandedSettings,
          orientation: Orientation.vertical,
          barreChordStyle: BarreChordStyle.ARC,
        })
        .draw()

      saveSvg('left handed vertical arc barre', container.outerHTML)
    })

    it('Should render left-handed horizontal arc barre chords', () => {
      svguitar
        .chord(leftHandedChord)
        .configure({
          ...leftHandedSettings,
          orientation: Orientation.horizontal,
          barreChordStyle: BarreChordStyle.ARC,
        })
        .draw()

      saveSvg('left handed horizontal arc barre', container.outerHTML)
    })

    it('Should render a left-handed vertical chord with the fret label left', () => {
      svguitar
        .chord(leftHandedChord)
        .configure({ ...leftHandedSettings, fretLabelPosition: FretLabelPosition.LEFT })
        .draw()

      saveSvg('left handed vertical fret label left', container.outerHTML)
    })

    it('Should render a left-handed handdrawn chord in both orientations', () => {
      svguitar
        .chord(leftHandedChord)
        .configure({ ...leftHandedSettings, style: ChordStyle.handdrawn })
        .draw()

      saveSvg('left handed handdrawn vertical', container.outerHTML)

      svguitar.configure({ orientation: Orientation.horizontal }).draw()

      saveSvg('left handed handdrawn horizontal', container.outerHTML)
    })

    it('Should put the lowest string on the right in vertical orientation', () => {
      svguitar.configure(leftHandedSettings).draw()

      const lowE = container.querySelector('.tuning-0')
      const highE = container.querySelector('.tuning-5')

      expect(Number(lowE?.getAttribute('x'))).toBeGreaterThan(Number(highE?.getAttribute('x')))
    })
  })

  it('Should render an svg of a horizontal chart', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        fixedDiagramPosition: true,
        orientation: Orientation.horizontal,
        strings: 5,
        frets: 6,
      })
      .draw()

    saveSvg('horizontal fixed diagram position', container.outerHTML)
  })

  it('Should render the fret position correctly on the bottom', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        fixedDiagramPosition: true,
        orientation: Orientation.horizontal,
        fretLabelPosition: FretLabelPosition.LEFT,
        strings: 5,
        frets: 6,
        position: 5,
      })
      .draw()

    saveSvg('horizontal bottom fret position', container.outerHTML)
  })

  it('Should make room for a large fret label', () => {
    const { width } = svguitar
      .chord({
        fingers: [
          [1, 2],
          [3, 3],
        ],
        barres: [],
      })
      .configure({
        strings: 6,
        frets: 5,
        position: 12,
        fretLabelFontSize: 120,
        title: 'Large fret label',
      })
      .draw()

    const label = container.querySelector('.fret-position')!
    expect(label.getAttribute('font-size')).toBe('120')
    expect(width).toBeGreaterThan(400)

    saveSvg('large fret label', container.outerHTML)
  })

  it('Should make room for a large fret label on the left', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        strings: 6,
        frets: 5,
        position: 12,
        fretLabelPosition: FretLabelPosition.LEFT,
        fretLabelFontSize: 120,
        title: 'Large fret label left',
      })
      .draw()

    saveSvg('large fret label left', container.outerHTML)
  })

  it('Should make room for a large fret label in a horizontal chart', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        orientation: Orientation.horizontal,
        strings: 6,
        frets: 5,
        position: 12,
        fretLabelFontSize: 120,
        title: 'Large fret label horizontal',
      })
      .draw()

    saveSvg('large fret label horizontal', container.outerHTML)
  })

  describe('fret label format', () => {
    const chord = {
      fingers: [
        [1, 2],
        [3, 3],
      ] as Finger[],
      barres: [],
      title: 'A',
      position: 5,
    }

    describe.each([Orientation.vertical, Orientation.horizontal])('%s', (orientation) => {
      it.each([
        [FretLabelFormat.FR, '5fr'],
        [FretLabelFormat.NUMBER, '5'],
        [FretLabelFormat.ROMAN, 'V'],
        [FretLabelFormat.ORDINAL, '5th'],
        [FretLabelFormat.ORDINAL_WITH_FR, '5th Fr'],
      ])('Should render the fret label in the %s format', (fretLabelFormat, expected) => {
        svguitar.chord(chord).configure({ orientation, fretLabelFormat }).draw()

        expect(container.querySelector('.fret-position')!.textContent).toBe(expected)

        saveSvg(`fret label format ${fretLabelFormat} ${orientation}`, container.outerHTML)
      })
    })

    it('Should render the ordinal suffix as superscript', () => {
      svguitar.chord(chord).configure({ fretLabelFormat: FretLabelFormat.ORDINAL }).draw()

      const spans = container.querySelectorAll('.fret-position tspan')
      expect(spans[1].textContent).toBe('th')
      expect(Number(spans[1].getAttribute('font-size'))).toBeLessThan(
        Number(spans[0].getAttribute('font-size')),
      )
    })

    it('Should render the fret label with a custom format function', () => {
      svguitar
        .chord(chord)
        .configure({ fretLabelFormat: (position) => `${position}. Bund` })
        .draw()

      expect(container.querySelector('.fret-position')!.textContent).toBe('5. Bund')
    })

    it.each([Orientation.vertical, Orientation.horizontal])(
      'Should render an ordinal fret label in handdrawn style %s',
      (orientation) => {
        svguitar
          .chord(chord)
          .configure({
            orientation,
            style: ChordStyle.handdrawn,
            fretLabelFormat: FretLabelFormat.ORDINAL_WITH_FR,
          })
          .draw()

        saveSvg(`fret label format ordinal handdrawn ${orientation}`, container.outerHTML)
      },
    )
  })

  it('Should render fingers over barre chords', () => {
    svguitar
      .chord({
        fingers: [[2, 1, { color: 'green', text: '1' }]],
        barres: [
          {
            fromString: 3,
            toString: 1,
            fret: 1,
            color: 'blue',
          },
        ],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Finger over Barre Chord',
      })
      .draw()

    saveSvg('finger over barre', container.outerHTML)
  })

  it('Should render barre chords as arcs', () => {
    svguitar
      .chord({
        fingers: [
          [3, 1],
          [1, 1],
          [4, 3],
          [1, 3],
          [5, 5],
          [1, 5],
        ],
        barres: [
          {
            fromString: 3,
            toString: 1,
            fret: 1,
          },
          {
            fromString: 4,
            toString: 1,
            fret: 3,
          },
          {
            fromString: 5,
            toString: 1,
            fret: 5,
          },
        ],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Arc Barre Chords',
        barreChordStyle: BarreChordStyle.ARC,
      })
      .draw()

    saveSvg('arc barre chords', container.outerHTML)
  })

  it('Should render barre chords as arcs vertically', () => {
    svguitar
      .chord({
        fingers: [
          [3, 1],
          [1, 1],
          [4, 3],
          [1, 3],
          [5, 5],
          [1, 5],
        ],
        barres: [
          {
            fromString: 3,
            toString: 1,
            fret: 1,
          },
          {
            fromString: 4,
            toString: 1,
            fret: 3,
          },
          {
            fromString: 5,
            toString: 1,
            fret: 5,
          },
        ],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Vertical Arc Barre Chords',
        barreChordStyle: BarreChordStyle.ARC,
        orientation: Orientation.horizontal,
      })
      .draw()

    saveSvg('arc barre chords vertical', container.outerHTML)
  })

  it('Should set barre chord style on individual barre chord', () => {
    svguitar
      .chord({
        fingers: [
          [3, 1],
          [1, 1],
          [4, 3],
          [1, 3],
        ],
        barres: [
          {
            fromString: 3,
            toString: 1,
            fret: 1,
            style: BarreChordStyle.ARC,
          },
          {
            fromString: 4,
            toString: 1,
            fret: 3,
          },
        ],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Mixed Box and Arc Barre Chords',
      })
      .draw()

    saveSvg('arc and box barre chords', container.outerHTML)
  })

  it('Should render both barre chord styles in their own color', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [
          {
            fret: 1,
            fromString: 5,
            toString: 1,
            color: 'red',
          },
          {
            fret: 3,
            fromString: 4,
            toString: 1,
            color: 'blue',
            style: BarreChordStyle.ARC,
          },
        ],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Colored Barre Chord Styles',
      })
      .draw()

    saveSvg('colored barre chord styles', container.outerHTML)
  })

  it('Should render text on the fingers', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, 'A'],
          [2, 1, 'B'],
          [3, 2, 'C'],
          [4, 0], // fret 0 = open string
          [5, 'x'], // fret x = muted string
        ],
        barres: [],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Text on Fingers',
        fingerTextColor: 'tomato',
      })
      .draw()

    saveSvg('text on fingers', container.outerHTML)
  })

  it('Should set the stroke width on silent and open string indicators', () => {
    svguitar
      .chord({
        fingers: [
          [2, 0],
          [3, 'x'],
          [4, 0, { strokeWidth: 5 }],
          [5, 'x', { strokeWidth: 5 }],
        ],
        barres: [],
      })
      .configure({
        title: 'Open & Silent String Indicator Strokes',
      })
      .draw()

    saveSvg('silent and open strokes', container.outerHTML)
  })

  it('Should set the stroke colors on silent and open string indicators', () => {
    svguitar
      .chord({
        fingers: [
          [4, 0, { strokeColor: 'blue' }],
          [5, 'x', { strokeColor: 'green' }],
        ],
        barres: [],
      })
      .configure({
        title: 'Open & Silent String Indicator Colors',
      })
      .draw()

    saveSvg('silent and open colored', container.outerHTML)
  })

  it('Should render text on silent and open string indicators', () => {
    svguitar
      .chord({
        fingers: [
          [2, 0, 'A'],
          [3, 'x', 'B'],
          [4, 0, { text: 'C', textColor: 'green' }],
          [5, 'x', { text: 'D', textColor: 'blue' }],
        ],
        barres: [],
      })
      .configure({
        title: 'Text on Open & Silent Strings',
      })
      .draw()

    saveSvg('silent and open colored', container.outerHTML)
  })

  it('Should render text on silent and open string indicators vertically', () => {
    svguitar
      .chord({
        fingers: [
          [2, 0, 'A'],
          [3, 'x', 'B'],
          [4, 0, { text: 'C', textColor: 'green' }],
          [5, 'x', { text: 'D', textColor: 'blue' }],
        ],
        barres: [],
      })
      .configure({
        orientation: Orientation.horizontal,
        title: 'Text on Open & Silent Strings Horizontal',
      })
      .draw()

    saveSvg('silent and open colored', container.outerHTML)
  })

  it('Should render fingers with a different color', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, { color: 'green' }],
          [2, 1, { text: 'B', color: 'blue' }],
        ],
        barres: [],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Colored Fingers',
      })
      .draw()

    saveSvg('colored fingers', container.outerHTML)
  })

  it('Should render square fingers', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, { shape: Shape.SQUARE }],
          [2, 3, { shape: Shape.SQUARE, color: 'blue', text: 'X' }],
        ],
        barres: [],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Square Fingers',
      })
      .draw()

    saveSvg('square fingers', container.outerHTML)
  })

  it('Should render triangle fingers', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, { shape: Shape.TRIANGLE }],
          [2, 3, { shape: Shape.TRIANGLE, color: 'blue', text: 'X' }],
        ],
        barres: [],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Triangle Fingers',
      })
      .draw()

    saveSvg('triangle fingers', container.outerHTML)
  })

  it('Should render pentagon shaped fingers', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, { shape: Shape.PENTAGON }],
          [2, 3, { shape: Shape.PENTAGON, color: 'blue', text: 'X' }],
        ],
        barres: [],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Pentagon Fingers',
      })
      .draw()

    saveSvg('pentagon fingers', container.outerHTML)
  })

  it('Should render outline square fingers ', () => {
    svguitar
      .chord({
        fingers: [
          [
            2,
            3,
            {
              shape: Shape.SQUARE,
              color: 'blue',
              text: 'X',
              strokeColor: 'red',
              strokeWidth: 3,
            },
          ],
        ],
        barres: [],
      })
      .configure({
        title: 'Outline Square Fingers',
      })
      .draw()

    saveSvg('outline square fingers', container.outerHTML)
  })

  it('Should render outline triangle fingers', () => {
    svguitar
      .chord({
        fingers: [
          [
            2,
            3,
            {
              shape: Shape.TRIANGLE,
              color: 'blue',
              text: 'X',
              strokeColor: 'red',
              strokeWidth: 3,
            },
          ],
        ],
        barres: [],
      })
      .configure({
        title: 'Outline Triangle Fingers',
      })
      .draw()

    saveSvg('outline triangle fingers', container.outerHTML)
  })

  it('Should render pentagon shaped fingers', () => {
    svguitar
      .chord({
        fingers: [
          [
            2,
            3,
            {
              shape: Shape.PENTAGON,
              color: 'blue',
              text: 'X',
              strokeColor: 'red',
              strokeWidth: 3,
            },
          ],
        ],
        barres: [],
      })
      .configure({
        title: 'Outline Pentagon Fingers',
      })
      .draw()

    saveSvg('outline pentagon fingers', container.outerHTML)
  })

  it('Should render an outlined barre chord', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [
          {
            fromString: 4,
            toString: 2,
            fret: 1,
            strokeWidth: 3,
            strokeColor: 'green',
          },
        ],
      })
      .configure({
        title: 'Outlined Barre Chord',
      })
      .draw()

    saveSvg('outline barre', container.outerHTML)
  })

  it('Should render all fingers and barre chords with an outline', () => {
    svguitar
      .chord({
        fingers: [
          [2, 3, { shape: Shape.SQUARE }],
          [3, 4],
        ],
        barres: [
          {
            fromString: 3,
            toString: 1,
            fret: 1,
          },
        ],
      })
      .configure({
        fingerStrokeWidth: 3,
        barreChordStrokeWidth: 3,
        barreChordStrokeColor: 'green',
        fingerStrokeColor: 'red',
        title: 'Outlined',
      })
      .draw()

    saveSvg('outline fingers', container.outerHTML)
  })

  it('Should throw an error if an invliad shape is provided', () => {
    expect(() => {
      svguitar
        .chord({
          fingers: [[1, 2, { shape: 'XXX' as Shape }]],
          barres: [],
        })
        .draw()
    }).toThrowError(/XXX/)
  })

  it('Should render text on fingers with a different color', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, { text: 'G', textColor: 'green' }],
          [2, 1, { text: 'B', textColor: 'blue' }],
          [3, 1, { textColor: 'green' }], // no effect
        ],
        barres: [],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Colored Text on Fingers',
      })
      .draw()

    saveSvg('colored text on fingers', container.outerHTML)
  })

  it('Should render barre chords with a different color', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [
          {
            fret: 1,
            fromString: 4,
            toString: 1,
            color: 'blue',
          },
          {
            fret: 3,
            fromString: 5,
            toString: 2,
            color: 'red',
          },
        ],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Colored Barre Chords',
      })
      .draw()

    saveSvg('colored barre chords', container.outerHTML)
  })

  it('Should render text on barre chords with a different color', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [
          {
            fret: 1,
            fromString: 4,
            toString: 1,
            text: 'Blue Text',
            textColor: 'blue',
          },
          {
            fret: 3,
            fromString: 5,
            toString: 2,
            text: 'Red Text',
            textColor: 'red',
          },
          {
            fret: 2,
            fromString: 3,
            toString: 2,
            textColor: 'red',
          },
        ],
      })
      .configure({
        strings: 5,
        frets: 6,
        title: 'Colored Text on Barre Chords',
      })
      .draw()

    saveSvg('colored text on barre chords', container.outerHTML)
  })

  it('Should render text on the barre chords', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [
          {
            fret: 1,
            fromString: 4,
            toString: 1,
            text: 'B',
          },
          {
            fret: 3,
            fromString: 5,
            toString: 2,
            text: 'A',
          },
        ],
      })
      .configure({
        strings: 5,
        frets: 5,
        title: 'Text on Barres',
        fingerTextColor: 'lightgreen',
      })
      .draw()

    saveSvg('text on barre chords', container.outerHTML)
  })

  it('Should render a title nicely', () => {
    svguitar
      .configure({
        title: 'Test Title',
      })
      .draw()

    saveSvg('with title', container.outerHTML)
  })

  it('Should render a title provided as part of the chord', () => {
    svguitar
      .configure({
        title: 'DO NOT RENDER THIS',
      })
      .chord({
        fingers: [],
        barres: [],
        title: 'title from chord',
      })
      .draw()

    saveSvg('title from chord', container.outerHTML)
  })

  it('Should render the position provided as part of the chord', () => {
    svguitar
      .configure({
        position: 999,
      })
      .chord({
        fingers: [],
        barres: [],
        position: 3,
      })
      .draw()

    saveSvg('position from chord', container.outerHTML)
  })

  it('Should not render a nut if no position is true', () => {
    svguitar
      .configure({
        title: 'No position',
        noPosition: true,
      })
      .chord({
        fingers: [],
        barres: [],
        position: 3,
      })
      .draw()

    saveSvg('no position', container.outerHTML)
  })

  it('Should not render a nut if no position is true and position is 1', () => {
    svguitar
      .configure({
        title: 'No nut',
        noPosition: true,
      })
      .chord({
        fingers: [],
        barres: [],
      })
      .draw()

    saveSvg('no position with position 1', container.outerHTML)
  })

  it('Should render a large title', () => {
    svguitar
      .configure({
        title: 'A',
        titleFontSize: 200,
      })
      .draw()

    saveSvg('large title', container.outerHTML)
  })

  it('Should render a very long title nicely', () => {
    svguitar
      .configure({
        title: 'This is a very long title that does not fit easily',
      })
      .draw()

    saveSvg('with long title', container.outerHTML)
  })

  it('Should render 8 strings', () => {
    svguitar
      .configure({
        title: '8 Strings',
      })
      .configure({
        strings: 8,
      })
      .draw()

    saveSvg('8 strings', container.outerHTML)
  })

  it('Should render 8 frets', () => {
    svguitar
      .configure({
        title: '8 Frets',
      })
      .configure({
        frets: 8,
      })
      .draw()

    saveSvg('8 frets', container.outerHTML)
  })

  it('Should render from fret 2 with the fret label left', () => {
    svguitar
      .configure({
        position: 2,
        fretLabelPosition: FretLabelPosition.LEFT,
      })
      .draw()

    saveSvg('starting fret 2 left', container.outerHTML)
  })

  it('Should render from fret 2 with the fret label right', () => {
    svguitar
      .configure({
        position: 2,
        fretLabelPosition: FretLabelPosition.RIGHT,
      })
      .draw()

    saveSvg('starting fret 2 right', container.outerHTML)
  })

  it('Should render all tunings', () => {
    svguitar
      .configure({
        strings: 5,
        tuning: ['1', '2', '3', '4', '5'],
      })
      .draw()

    saveSvg('tunings', container.outerHTML)
  })

  it('Should render not render all tunings if there are extranous tunings', () => {
    svguitar
      .configure({
        strings: 5,
        tuning: ['1', '2', '3', '4', '5', '6'],
      })
      .draw()

    saveSvg('too many tunings', container.outerHTML)
  })

  it('Should render barre chords', () => {
    svguitar
      .configure({
        strings: 5,
        frets: 5,
      })
      .chord({
        fingers: [],
        barres: [
          {
            fret: 1,
            fromString: 4,
            toString: 1,
          },
          {
            fret: 3,
            fromString: 5,
            toString: 2,
          },
        ],
      })
      .draw()

    saveSvg('barre chords', container.outerHTML)
  })

  it('Should render everything in red', () => {
    svguitar
      .configure({
        color: '#f00',
        tuning: ['1', '2', '3', '4', '5', '6'],
        title: 'Test',
        position: 3,
      })
      .chord({
        fingers: [
          [1, 2],
          [2, 1],
          [3, 2],
          [4, 0], // fret 0 = open string
          [5, 'x'], // fret x = muted string
        ],
        barres: [],
      })
      .draw()

    saveSvg('red', container.outerHTML)
  })

  it('Should render correctly with all default settings overridden', () => {
    svguitar
      .configure({
        strings: 6,
        frets: 5,
        position: 1,
        tuning: [],
        tuningsFontSize: 28,
        fretLabelFontSize: 38,
        fretLabelPosition: FretLabelPosition.RIGHT,
        fingerSize: 0.65,
        sidePadding: 0.2,
        titleFontSize: 48,
        titleBottomMargin: 0,
        color: '#000',
        emptyStringIndicatorSize: 0.6,
        strokeWidth: 2,
        topFretWidth: 10,
        fretSize: 1.5,
        barreChordRadius: 0.25,
        fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
      })
      .chord({
        fingers: [
          [1, 2],
          [2, 1],
          [3, 2],
          [4, 0], // fret 0 = open string
          [5, 'x'], // fret x = muted string
        ],
        barres: [],
      })
      .draw()

    saveSvg('settings overridden', container.outerHTML)
  })

  it('Should render correctly without any configuration', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2],
          [2, 1],
          [3, 2],
          [4, 0], // fret 0 = open string
          [5, 'x'], // fret x = muted string
        ],
        barres: [],
      })
      .draw()

    saveSvg('settings overridden', container.outerHTML)
  })

  it('Should render very fat strokes', () => {
    svguitar
      .configure({
        title: 'Fat Strokes',
        strokeWidth: 10,
        topFretWidth: 30,
      })
      .chord({
        fingers: [
          [1, 2],
          [2, 1],
          [3, 2],
          [4, 0], // fret 0 = open string
          [5, 'x'], // fret x = muted string
        ],
        barres: [],
      })
      .draw()

    saveSvg('fat strokes', container.outerHTML)
  })

  it('Should render a green background', () => {
    svguitar
      .configure({
        title: 'With Background',
        backgroundColor: '#00FF00',
      })
      .draw()

    saveSvg('with background', container.outerHTML)
  })

  it('Should vertically center the barre correctly', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [
          {
            fret: 1,
            fromString: 4,
            toString: 1,
          },
        ],
      })
      .configure({
        title: 'Centered Barre',
        fretSize: 1,
        fingerSize: 1,
        strokeWidth: 5,
        fingerColor: 'tomato',
        barreChordRadius: 0,
      })
      .draw()

    saveSvg('centered barre', container.outerHTML)
  })

  it('Should render two diagrams in the same position, with and without title', () => {
    svguitar
      .configure({
        title: 'With Title',
        fixedDiagramPosition: true,
      })
      .draw()
    saveSvg('fixed diagram position 1', container.outerHTML)

    svguitar
      .configure({
        title: undefined,
        fixedDiagramPosition: true,
      })
      .draw()
    saveSvg('fixed diagram position 2', container.outerHTML)

    svguitar
      .configure({
        fixedDiagramPosition: true,
      })
      .chord({
        fingers: [[5, 'x']],
        barres: [],
      })
      .draw()
    saveSvg('fixed diagram position 3', container.outerHTML)
  })

  it('Should add custom classes to the barrre chord', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [
          {
            fret: 1,
            fromString: 4,
            toString: 1,
            className: 'custom-class-123',
          },
        ],
      })
      .configure({
        title: 'Barre with Custom Class',
      })
      .draw()

    saveSvg('barre with class', container.outerHTML)
  })

  it('Should add custom classes to fingers', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2, { text: 'a', className: 'custom-class-a' }],
          [2, 1, { text: 'b', className: 'custom-class-b' }],
          [3, 1, { text: 'c', className: 'custom-class-c' }],
        ],
        barres: [],
      })
      .configure({
        title: 'Fingers with Custom Class',
      })
      .draw()

    saveSvg('fingers with class', container.outerHTML)
  })

  it('Should add a watermark', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        tuning: ['1', '2', '3', '4', '5', '6'],
        title: 'With watermark',
        watermark: 'test watermark',
        watermarkFontSize: 20,
        watermarkColor: 'rgba(255, 0, 0, 0.5)',
      })
      .draw()

    saveSvg('with watermark', container.outerHTML)
  })

  it('Should add a watermark on a horizontal chart', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        orientation: Orientation.horizontal,
        tuning: ['1', '2', '3', '4', '5', '6'],
        title: 'Horizontal watermark',
        watermark: 'test watermark',
        watermarkFontSize: 20,
        watermarkColor: 'rgba(255, 0, 0, 0.5)',
      })
      .draw()

    saveSvg('with watermark horizontal', container.outerHTML)
  })

  it('Should render a chart with an SVG title', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        title: 'SVG Title',
        svgTitle: 'This is the SVG title',
      })
      .draw()

    saveSvg('with svg title', container.outerHTML)
  })

  it('Should render a chart with fret markers', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        fretMarkers: [
          0,
          {
            fret: 1,
            color: '#FF0000',
          },
          {
            fret: 2,
            shape: Shape.SQUARE,
          },
          {
            fret: 3,
            size: 1,
          },
          {
            fret: 4,
            strokeColor: '#0000FF',
            strokeWidth: 3,
          },
        ],
      })
      .draw()

    saveSvg('fret markers', container.outerHTML)
  })

  it('Should render a chart with double fret markers', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        frets: 6,
        fretMarkers: [
          {
            fret: 0,
            double: true,
          },
          {
            fret: 1,
            color: '#FF0000',
            double: true,
          },
          {
            fret: 2,
            shape: Shape.SQUARE,
            double: true,
          },
          {
            fret: 3,
            double: true,
            distance: 0.8,
          },
          {
            fret: 4,
            double: true,
            distance: 1,
          },
          {
            fret: 5,
            double: true,
            distance: 0,
          },
        ],
      })
      .draw()

    saveSvg('double fret markers', container.outerHTML)
  })

  it('Should render a horizontal chart with double fret markers', () => {
    svguitar
      .chord({
        fingers: [
          [1, 2],
          [2, 1],
          [3, 2],
          [4, 0],
          [5, 'x'],
        ],
        barres: [
          {
            fret: 3,
            fromString: 4,
            toString: 1,
          },
        ],
      })
      .configure({
        orientation: Orientation.horizontal,
        frets: 14,
        fretMarkers: [
          2,
          4,
          6,
          8,
          {
            fret: 11,
            double: true,
          },
        ],
      })
      .draw()

    saveSvg('fret markers horizontal', container.outerHTML)
  })

  it('Should remove all fret markers', () => {
    svguitar
      .chord({
        fingers: [],
        barres: [],
      })
      .configure({
        showFretMarkers: false,
        fretMarkers: [2, 4, 6],
      })
      .draw()

    saveSvg('hide fret markers', container.outerHTML)
  })

  test.each`
    setting          | value | valid
    ${'strings'}     | ${1}  | ${false}
    ${'strings'}     | ${2}  | ${true}
    ${'frets'}       | ${0}  | ${true}
    ${'frets'}       | ${-1} | ${false}
    ${'position'}    | ${1}  | ${true}
    ${'position'}    | ${0}  | ${false}
    ${'fretSize'}    | ${-1} | ${false}
    ${'fingerSize'}  | ${-1} | ${false}
    ${'strokeWidth'} | ${-1} | ${false}
  `('Should correctly sanity check the settings', ({ setting, value, valid }) => {
    // console.log(`Should ${valid ? 'not' : ''} thrown if ${setting} is ${value}`)
    if (valid) {
      expect(() => svguitar.configure({ [setting]: value })).not.toThrow()
    } else {
      expect(() => svguitar.configure({ [setting]: value })).toThrow()
    }
  })

  describe.each([ChordStyle.normal, ChordStyle.handdrawn])('string indicator classes (%s)', (style) => {
    beforeEach(() => {
      svguitar
        .chord({
          fingers: [
            [6, 'x', { className: 'my-silent' }],
            [5, 'x'],
            [1, 0, { className: 'my-open' }],
          ],
          barres: [],
        })
        .configure({ style })
        .draw()
    })

    it('Should add the silent-string classes to both lines of the X', () => {
      expect(container.querySelectorAll('.silent-string').length).toBe(4)
      expect(container.querySelectorAll('.silent-string-0').length).toBe(2)
    })

    it('Should add a custom className to open and silent strings', () => {
      expect(container.querySelectorAll('.silent-string.my-silent').length).toBe(2)
      expect(container.querySelector('.silent-string-1.my-silent')).toBeNull()
      expect(container.querySelector('.open-string.my-open')).not.toBeNull()
    })
  })

  it('Should add classes to strings and frets', () => {
    svguitar.chord({ fingers: [], barres: [] }).draw()

    expect(container.querySelectorAll('.string').length).toBe(6)
    expect(container.querySelector('.top-fret')).not.toBeNull()
  })

  describe('SVG string export', () => {
    it('Should return the rendered diagram as an SVG string via toSvg()', () => {
      svguitar
        .chord({
          fingers: [
            [1, 2, '1'],
            [2, 1, '2'],
            [3, 3, '3'],
          ],
          barres: [],
        })
        .configure({ title: 'Foo' })
        .draw()

      const svg = svguitar.toSvg()

      expect(typeof svg).toBe('string')
      expect(svg).toMatch(/^<svg/)
      expect(svg).toContain('xmlns="http://www.w3.org/2000/svg"')
      expect(svg).toContain('class="title"')
      expect(svg).toContain('</svg>')
    })

    it('Should render and export without a container (headless mode)', () => {
      const headless = new SVGuitarChord()

      const dimensions = headless
        .chord({
          fingers: [
            [1, 2, '1'],
            [2, 1, '2'],
          ],
          barres: [{ fromString: 5, toString: 1, fret: 1 }],
        })
        .configure({ title: 'Headless', tuning: ['E', 'A', 'D', 'G', 'B', 'E'] })
        .draw()

      expect(dimensions.width).toBeGreaterThan(0)
      expect(dimensions.height).toBeGreaterThan(0)

      const svg = headless.toSvg()

      expect(svg).toMatch(/^<svg/)
      expect(svg).toContain('xmlns="http://www.w3.org/2000/svg"')
      expect(svg).toContain('class="title"')
      expect(svg).toContain('Headless')

      saveSvg('headless chord', svg)
    })

    it('Should render and export the handdrawn style without a container', () => {
      const headless = new SVGuitarChord()

      const dimensions = headless
        .chord({
          fingers: [
            [1, 2, '1'],
            [2, 1, '2'],
          ],
          barres: [{ fromString: 5, toString: 1, fret: 1 }],
        })
        .configure({
          title: 'Headless',
          tuning: ['E', 'A', 'D', 'G', 'B', 'E'],
          style: ChordStyle.handdrawn,
        })
        .draw()

      expect(dimensions.width).toBeGreaterThan(0)
      expect(dimensions.height).toBeGreaterThan(0)

      const svg = headless.toSvg()

      expect(svg).toMatch(/^<svg/)
      expect(svg).toContain('xmlns="http://www.w3.org/2000/svg"')
      expect(svg).toContain('Patrick Hand')
      expect(svg).toContain('Headless')

      // the diagram is only attached to the document while measuring
      expect(container.querySelector('svg')).toBeNull()

      saveSvg('headless chord handdrawn', svg)
    })
  })

  it('Should draw the handdrawn style as well-formed SVG', () => {
    svguitar
      .configure({ style: ChordStyle.handdrawn, svgTitle: 'Title' })
      .chord({ fingers: [[1, 2]], barres: [] })
      .draw()

    // Serializing to XML (e.g. with newer svgdom versions) rejects elements outside of a namespace
    // and attribute names with a colon that aren't namespaced.
    const elements = Array.from(container.querySelectorAll('svg, svg *'))

    expect(elements.length).toBeGreaterThan(1)
    elements.forEach((element) => {
      expect(element.namespaceURI).toBe('http://www.w3.org/2000/svg')
      Array.from(element.attributes).forEach((attribute) => {
        expect(attribute.namespaceURI === null && attribute.name.includes(':')).toBe(false)
      })
    })
  })

  describe('handdrawn variations', () => {
    const render = () => {
      const chart = new SVGuitarChord(setUpSvgDom().documentElement)
        .configure({ style: ChordStyle.handdrawn })
        .chord({ fingers: [[1, 2]], barres: [] })
      chart.draw()

      return chart.toSvg()
    }

    it('Should draw the same chord identically every time', () => {
      expect(render()).toEqual(render())
    })

    it('Should vary shapes of the same size within a chord', () => {
      const strings = render().match(/<g[^>]*class="string[^"]*"[^>]*>.*?<\/g>/g) ?? []

      expect(strings.length).toBeGreaterThan(1)
      expect(new Set(strings.map((s) => s.replace(/class="[^"]*"/, ''))).size).toBe(strings.length)
    })
  })

  describe('handdrawn font loading', () => {
    let resolveFontLoad: () => void
    let addedFonts: unknown[]

    beforeEach(() => {
      const fontLoaded = new Promise<void>((resolve) => {
        resolveFontLoad = resolve
      })

      class FakeFontFace {
        status = 'unloaded'

        private loading?: Promise<void>

        load() {
          if (!this.loading) {
            this.loading = fontLoaded.then(() => {
              this.status = 'loaded'
            })
          }

          return this.loading
        }
      }

      addedFonts = []
      ;(global as any).FontFace = FakeFontFace
      ;(container.ownerDocument as any).fonts = { add: (font: unknown) => addedFonts.push(font) }
    })

    afterEach(() => {
      delete (global as any).FontFace
    })

    const flush = () => new Promise((resolve) => setTimeout(resolve))

    it('Should redraw a handdrawn diagram once its font has loaded', async () => {
      const chart = new SVGuitarChord(container).configure({ style: ChordStyle.handdrawn })
      const drawSpy = jest.spyOn(chart, 'draw')

      chart.draw()
      chart.draw()

      expect(addedFonts).toHaveLength(1)

      resolveFontLoad()
      await flush()

      expect(drawSpy).toHaveBeenCalledTimes(3)

      chart.draw()
      await flush()

      expect(drawSpy).toHaveBeenCalledTimes(4)
    })

    it('Should not redraw a removed diagram once its font has loaded', async () => {
      const chart = new SVGuitarChord(container).configure({ style: ChordStyle.handdrawn })
      const drawSpy = jest.spyOn(chart, 'draw')

      chart.draw()
      chart.remove()

      resolveFontLoad()
      await flush()

      expect(drawSpy).toHaveBeenCalledTimes(1)
    })
  })
})
