# HW05 - Delivery Calculator

My fifth JavaScript homework.

## Delivery Rules

- Free delivery for members.
- Free delivery for orders of 50 GEL or more.
- Otherwise, 3 GEL + 0.5 GEL per kilometer.

## Test Cases

| Order | Distance | Member | Delivery |
|---|---|---|---|
| 42 GEL | 6 km | false | 6 GEL |
| 25 GEL | 4 km | true | 0 GEL |
| 60 GEL | 5 km | false | 0 GEL |

## Terminal Output

```
Order: 42 GEL, Distance: 6 km, Member: false, Delivery: 6 GEL, Paid delivery.

Order: 25 GEL, Distance: 4 km, Member: true, Delivery: 0 GEL, Free delivery.

Order: 60 GEL, Distance: 5 km, Member: false, Delivery: 0 GEL, Free delivery.
```

## Error and Fix

Error: SyntaxError.

I removed the value of distanceKm.
I fixed the error by adding the correct value.

## Author

Inga Tchintcharauli
