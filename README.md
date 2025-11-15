# Successive Function Calls: Chainable Addition

# Aufeinanderfolgende Funktionsaufrufe: Verkettbare Addition

[English](#english) | [Deutsch](#deutsch)

---

## English

### Overview

A JavaScript implementation of a chainable addition function that uses function currying and implicit type coercion to enable successive function calls.

This project implements an `add` function that allows numbers to be summed through successive function calls. Each call returns a new function that can accept another number, creating a chain of additions. When the result is needed, the `valueOf` method automatically converts the function to its accumulated numeric value.

### How It Works

The solution leverages two key JavaScript concepts:

1. **Function Currying**: Each call to `add` returns a new function that accepts the next number
2. **Implicit Type Coercion**: Overriding the `valueOf` method allows automatic conversion to a number when needed

### Usage

```javascript
add(1)(2); // 3
add(1)(2)(3); // 6
add(1)(2)(3)(4); // 10
add(1)(2)(3)(4)(5); // 15
```

To explicitly get the numeric value, you can call `.valueOf()`:

```javascript
console.log(add(1)(2)(3).valueOf()); // 6
```

Or let JavaScript's type coercion do it automatically:

```javascript
console.log(add(1)(2)(3)); // Automatically converts to 6
```

### Implementation Details

- Each invocation of `add(n)` returns a function with an overridden `valueOf` method
- The returned function can be called again with another number, recursively building the sum
- When a numeric value is required (console.log, arithmetic operations, comparisons), JavaScript automatically calls `valueOf()`

### Running the Code

```bash
node add.js
```

Expected output:

```
3
6
10
15
```

### Use Cases

This pattern is useful for:

- Building fluent APIs with chainable methods
- Creating calculation builders
- Understanding JavaScript's type coercion system
- Implementing functional programming patterns

---

## Deutsch

### Überblick

Eine JavaScript-Implementierung einer verkettbaren Additionsfunktion, die Function Currying und implizite Typumwandlung verwendet, um aufeinanderfolgende Funktionsaufrufe zu ermöglichen.

Dieses Projekt implementiert eine `add`-Funktion, die es ermöglicht, Zahlen durch aufeinanderfolgende Funktionsaufrufe zu addieren. Jeder Aufruf gibt eine neue Funktion zurück, die die nächste Zahl akzeptieren kann, wodurch eine Kette von Additionen entsteht. Wenn das Ergebnis benötigt wird, wandelt die `valueOf`-Methode die Funktion automatisch in ihren akkumulierten numerischen Wert um.

### Funktionsweise

Die Lösung nutzt zwei zentrale JavaScript-Konzepte:

1. **Function Currying**: Jeder Aufruf von `add` gibt eine neue Funktion zurück, die die nächste Zahl akzeptiert
2. **Implizite Typumwandlung**: Durch Überschreiben der `valueOf`-Methode wird eine automatische Konvertierung in eine Zahl ermöglicht

### Verwendung

```javascript
add(1)(2); // 3
add(1)(2)(3); // 6
add(1)(2)(3)(4); // 10
add(1)(2)(3)(4)(5); // 15
```

Um den numerischen Wert explizit zu erhalten, kann `.valueOf()` aufgerufen werden:

```javascript
console.log(add(1)(2)(3).valueOf()); // 6
```

Oder JavaScript übernimmt die Typumwandlung automatisch:

```javascript
console.log(add(1)(2)(3)); // Wird automatisch zu 6 konvertiert
```

### Implementierungsdetails

- Jeder Aufruf von `add(n)` gibt eine Funktion mit einer überschriebenen `valueOf`-Methode zurück
- Die zurückgegebene Funktion kann erneut mit einer anderen Zahl aufgerufen werden, wodurch rekursiv die Summe aufgebaut wird
- Wenn ein numerischer Wert benötigt wird (console.log, arithmetische Operationen, Vergleiche), ruft JavaScript automatisch `valueOf()` auf

### Code ausführen

```bash
node add.js
```

Erwartete Ausgabe:

```
3
6
10
15
```

### Anwendungsfälle

Dieses Muster ist nützlich für:

- Erstellung fließender APIs mit verkettbaren Methoden
- Entwicklung von Berechnungs-Buildern
- Verständnis des Typumwandlungssystems von JavaScript
- Implementierung funktionaler Programmiermuster

---

## License / Lizenz

This is a coding challenge implementation.
