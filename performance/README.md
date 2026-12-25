# Restful Booker Performance Test (JMeter 5.6.3)

## Flow
Create token, create booking, get booking, update booking, delete booking.

## Run (Windows)
Requires Java and JMeter in `C:\jmeter` (or set `JMETER_HOME`).

    .\run.bat
    .\run.bat -Jusers=5 -Jrampup=5 -Jloops=1

Open `report\index.html` for the HTML report.

| Property | Default | Meaning |
|---|---|---|
| users | 10 | virtual users |
| rampup | 10 | ramp-up in seconds |
| loops | 2 | iterations per user |
| maxms | 3000 | response time limit in ms |
| host | restful-booker.herokuapp.com | target host |

## Design
- Test data comes from `data/bookings.csv`.
- Token and booking ID are correlated with JSON extractors.
- Assertions check status code, response body and duration.
- Think time of 0.5 to 1.5 seconds between requests.
- GUI listeners are not used; runs are command line only.
- Credentials are the public demo values from the API documentation.

## Results summary
10 users, 10 s ramp-up, 2 loops.

| Metric | Value |
|---|---|
| Run date | 24 December 2026 |
| Total requests | 100 |
| Error % | 0.00% |
| Average response time (ms) | 366 |
| 95th percentile (ms) | 843 |
| Max response time (ms) | 2400 |
| Throughput (requests/sec) | 4.71 |

Observations:
- All requests passed the status, body and 3000 ms duration assertions.
- Create Token was the slowest (average 681 ms). The other requests averaged 265 to 304 ms.
- This is a small sample load, so it does not show the API's capacity.