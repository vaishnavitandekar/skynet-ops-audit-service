const express = require("express");
const router = express.Router();
const db = require("./db");
const { v4: uuidv4 } = require("uuid");

const VALID_SEVERITY = [
    "info",
    "warning",
    "error",
    "critical"
];

router.get("/health", (req, res) => {
    res.json({
        "status": "ok",
        "service": "skynet-ops-audit-service",
        "environment": "dev",
        "timestamp": "2026-02-25T05:30:00Z"
    });
});

router.post("/events", async (req, res) => {
    try {
        const { type, tenantId, severity, message, source, metadata, occurredAt, traceId } = req.body;

        if (!tenantId || tenantId.trim() === "") {
            return res.status(400).json({ error: "tenantId must be non-empty" });
        }
        if (!message || message.trim() === "") {
            return res.status(400).json({ error: "message must be non-empty" });
        }
        if (!VALID_SEVERITY.includes(severity)) {
            return res.status(400).json({ error: "severity must be info | warning | error | critical" });
        }
        const event = {
            eventId: "evt_" + uuidv4().replace(/-/g, "").slice(0, 14),
            type,
            tenantId,
            severity,
            message,
            source,
            metadata: metadata || {},
            occurredAt: occurredAt || new Date().toISOString(),
            storedAt: new Date().toISOString(),
            traceId
        };
        await db.insertEvent(event); 
        res.status(201).json({ success: true, eventId: event.eventId, storedAt: event.storedAt });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "internal server error" });
    }
});

router.get("/events", async (req, res) => {
    try {
        const {
            tenantId,
            severity,
            type,
            limit = 20,
            offset = 0
        } = req.query;
        const filters = {
            tenantId,
            severity,
            type,
            limit: Math.min(parseInt(limit), 100),
            offset: parseInt(offset)
        };
        const events = await db.getEvents(filters);
        res.json({
            items: events,
            total: events.length,
            limit: filters.limit,
            offset: filters.offset
        });
    }
    catch (error) {
        res.status(500).json({
            error: "internal server error"
        });
    }
});

router.get("/metrics-demo", async (req, res) => {
    const mode = req.query.mode;
    console.log(`metrics-demo invoked | mode=${mode}`);
    if (mode === "error") {
        console.error("Simulated error triggered");
        return res.status(500).json({
            success: false,
            message: "Simulated error for observability testing"
        });
    }
    if (mode === "slow") {
        const delay = Math.floor(Math.random() * 2000) + 1000;
        console.log(`Simulating latency: ${delay} ms`);
        setTimeout(() => {
            res.json({
                success: true,
                message: "Slow response simulation",
                delay
            });
        }, delay);
        return;
    }
    if (mode === "burst") {
        for (let i = 1; i <= 10; i++) {
            console.log(`Burst log event ${i}`);
        }
        return res.json({
            success: true,
            message: "Log burst generated"
        });
    }
    res.json({
        success: true,
        message: "Metrics demo endpoint healthy"
    });

});

module.exports = router;