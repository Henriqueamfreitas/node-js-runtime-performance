DB1 — Transaction isolation
Transaction A reads an account balance of 100.

Transaction B changes the balance to 200 and commits.

Transaction A reads the same account again, within its original transaction.

Assume PostgreSQL and that transaction A has not modified the account.
Isolation level	Second read
Read Committed	? 200
Repeatable Read	? 100
Explain why the results differ.
because, for the first oine, it gets a new 'picture of the read' and, for the second one, it takes a pciture in the begining and uses it for the rest of the transaction

DB2 — Serializable vs lock ordering
What does the Serializable isolation level guarantee?
it guarantees that the transaction can really happen even with possible changes between the start and end of it

Is that guarantee the same as acquiring locks in a consistent order? Explain the difference.
no.
acquigind locks just prevent deadlock since rows will be locked in the same order for different transactions
the serialibzle just ensures that the transaction could happen even with posisble changes by others

DB3 — Invariant vs primitive
A hospital has only one remaining appointment slot. Two patients attempt to reserve it concurrently.

Assume availability is represented by a counter in a single database row.

Answer:
- What is the business invariant? counter <= limit; check constraint
- What is the potential failure mechanism? allow one of them and reject the other without trying again... it must return to the user to try another time/date
- What is the smallest sufficient database primitive to prevent the failure?
check counter <= limit

DB4 — SQLSTATE retrieval
Complete this table without consulting documentation.
SQLSTATE	Meaning	Should the transaction be retried?
23505	uniqueness no; it wont be approved in the second time
40P01	deadlock	it should? it cna be apporved in the second try
40001	optimisitc concurrency and yes; it cna be apporved in the second try

Explain any conditions associated with your retry decisions.

Confidence: 0–100%.






RDB1. Two concurrent transactions execute successfully under Serializable isolation. What must be true about their combined outcome?
it should have the same results doing A and then B and also B and then A

RDB2. Consider this implementation:
SELECT available_slots
FROM appointments
WHERE id = 1;


The application reads 1, calculates the new value as 0, and executes:
UPDATE appointments
SET available_slots = 0
WHERE id = 1;


The database has this constraint:
CHECK (available_slots >= 0)


Can two patients successfully reserve the last slot despite the constraint? Explain why and rewrite the update to prevent it.
Yes, because you are not lockjing the row for update neither putting the constraint in the whgere clause

UPDATE appointments
SET available_slots = 0
WHERE id = 1
and available_slots > 0;

RDB3. A transaction executes four SQL statements. The fourth statement fails with SQLSTATE 40001.

Should you retry only the fourth statement or the entire transaction? Why?
the entire transaction because, if failed, the transaction with error rolled back and some change may have affetc the resul for the previous statements

Confidence: 0–100%.
90