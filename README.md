# mayhew

[Mayhew's formula][1] for calculating one-repetition maximum.

## Example

```javascript
import { mayhew } from 'mayhew';

mayhew(100, 10);
// => 130.93427342753154
```

## Installation

```bash
$ npm install mayhew
```

## API

```javascript
import { mayhew } from 'mayhew';
```

### `mayhew(weight: number, reps: number)`

Given _Number_ `weight` and _Number_ `reps`, returns Mayhew's one-repetition
maximum as a _Number_.

   [1]: https://en.wikipedia.org/wiki/One-repetition_maximum#Mayhew_et_al.
