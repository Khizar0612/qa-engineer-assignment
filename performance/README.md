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
Fill in after your run.

| Metric | Value |
|---|---|
| Run date | |
| Total requests | |
| Error % | |
| Average response time (ms) | |
| 95th percentile (ms) | |
| Throughput (requests/sec) | |

Observations:
