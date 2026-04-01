import { Shield } from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const securityGroups = [
  {
    name: "All Users",
    objectId: "6545b6c0-040c-4a21-aa3b-90f506aed94b",
    type: "Security",
    membership: "Dynamic",
  },
  {
    name: "premium license users",
    objectId: "2d43548b-b4b9-4b02-ab37-6bf8cbf006fc",
    type: "Security",
    membership: "Assigned",
  },
  {
    name: "SG-Bahrain_Users",
    objectId: "dc380f77-7fcf-4646-9c23-f19873ac6446",
    type: "Security",
    membership: "Dynamic",
  },
  {
    name: "SG-basic users",
    objectId: "2bea26cd-72ed-4a56-b9c6-f5071cd6e299",
    type: "Security",
    membership: "Assigned",
  },
  {
    name: "SG-Global_Users",
    objectId: "bd109f5f-1708-4430-98e4-d46ea637006d",
    type: "Security",
    membership: "Dynamic",
  },
  {
    name: "SG-India_Users",
    objectId: "ace0abb5-04a3-41cf-bdfc-62427e62af2e",
    type: "Security",
    membership: "Dynamic",
  },
  {
    name: "SG-Kuwait_Users",
    objectId: "6bf1b1af-80ed-4669-ba42-39a84cac0341",
    type: "Security",
    membership: "Dynamic",
  },
  {
    name: "SG-Oman_users",
    objectId: "a1a16d8b-d3e0-467f-bd73-19c2a4f543c3",
    type: "Security",
    membership: "Dynamic",
  },
  {
    name: "SG-Qatar_Users",
    objectId: "a5373c0d-e9f0-4b53-adf6-e32aa7120a3b",
    type: "Security",
    membership: "Dynamic",
  },
  {
    name: "SG-Saudi_Users",
    objectId: "3a2dc809-b8f5-45c8-8ba3-129ac1a176e4",
    type: "Security",
    membership: "Dynamic",
  },
];

const conditionalPolicies = [
  {
    name: "Block legacy authentication",
    createdBy: "Microsoft-managed",
    state: "Off",
    created: "1/25/2026",
    modified: "5/26/2026",
  },
  {
    name: "Phishing-resistant multifactor authentication for admins",
    createdBy: "Microsoft-managed",
    state: "Off",
    created: "1/25/2026",
    modified: "5/26/2026",
  },
  {
    name: "Block Sign-ins Outside Allowed Countries",
    createdBy: "user",
    state: "Off",
    created: "5/3/2026",
    modified: "5/3/2026, 1:27:24 AM",
  },
  {
    name: "CA-MFA-All-Locations",
    createdBy: "user",
    state: "Report-only",
    created: "3/31/2026",
    modified: "3/31/2026, 11:12:05 PM",
  },
  {
    name: "SG-Bahrain_Users-MFA-LOCATION_BAHRAIN",
    createdBy: "user",
    state: "Report-only",
    created: "3/31/2026",
    modified: "3/31/2026, 11:43:05 PM",
  },
  {
    name: "SG-India_Users-MFA-LOCATION_INDIA",
    createdBy: "user",
    state: "Report-only",
    created: "3/31/2026",
    modified: "3/31/2026, 11:42:38 PM",
  },
  {
    name: "SG-Kuwait_Users-MFA-LOCATION_KUWAIT",
    createdBy: "user",
    state: "Report-only",
    created: "3/31/2026",
    modified: "3/31/2026, 11:44:31 PM",
  },
  {
    name: "SG-Oman_Users-MFA-LOCATION_OMAN",
    createdBy: "user",
    state: "Report-only",
    created: "3/31/2026",
    modified: "3/31/2026, 11:47:05 PM",
  },
  {
    name: "SG-Qatar_Users-MFA-LOCATION_QATAR",
    createdBy: "user",
    state: "Report-only",
    created: "3/31/2026",
    modified: "3/31/2026, 11:45:45 PM",
  },
  {
    name: "SG-Saudi_Users-MFA-LOCATION_SAUDI",
    createdBy: "user",
    state: "Report-only",
    created: "3/31/2026",
    modified: "3/31/2026, 11:53:52 PM",
  },
];

const namedLocations = [
  {
    name: "Allowed Location",
    locationType: "Countries (IP)",
    trusted: "Yes",
    policy: "SG-Bahrain Users-MFA-LOCATION-C...",
    created: "3/5/2026, 6:50:24 PM",
    modified: "3/5/2026, 6:50:24 PM",
  },
  {
    name: "LOC-Bahrain",
    locationType: "Countries (IP)",
    trusted: "No",
    policy: "SG-Bahrain Users-MFA-LOCATI...",
    created: "3/31/2026, 11:33:52 PM",
    modified: "3/31/2026, 11:33:52 PM",
  },
  {
    name: "LOC-INDIA",
    locationType: "Countries (GPS)",
    trusted: "No",
    policy: "SG-India_Users-MFA-LOCATI...",
    created: "3/31/2026, 11:52:47 PM",
    modified: "3/31/2026, 11:52:47 PM",
  },
  {
    name: "LOC-Kuwait",
    locationType: "Countries (GPS)",
    trusted: "No",
    policy: "SG-Kuwait_Users-MFA-LOCATI...",
    created: "3/31/2026, 11:30:17 PM",
    modified: "3/31/2026, 11:30:17 PM",
  },
  {
    name: "LOC-Oman",
    locationType: "Countries (GPS)",
    trusted: "No",
    policy: "SG-Oman_Users-MFA-LOCATI...",
    created: "3/31/2026, 11:40:05 PM",
    modified: "3/31/2026, 11:40:05 PM",
  },
  {
    name: "LOC-QATAR",
    locationType: "Countries (GPS)",
    trusted: "No",
    policy: "Not configured in any policy yet",
    created: "3/31/2026, 11:33:00 PM",
    modified: "3/31/2026, 11:33:37 PM",
  },
  {
    name: "LOC-Saudi",
    locationType: "Countries (GPS)",
    trusted: "No",
    policy: "SG-Saudi_Users-MFA-LOCATI...",
    created: "3/31/2026, 11:50:06 PM",
    modified: "3/31/2026, 11:50:06 PM",
  },
  {
    name: "LOC-UAE",
    locationType: "Countries (GPS)",
    trusted: "No",
    policy: "Not configured in any policy yet",
    created: "3/31/2026, 11:38:45 PM",
    modified: "3/31/2026, 11:37:09 PM",
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function StateBadge({ state }: { state: string }) {
  const styles: Record<string, string> = {
    "Report-only": "background:#fff8e1;color:#b45309;border:1px solid #fcd34d;",
    Off: "background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;",
    On: "background:#ecfdf5;color:#065f46;border:1px solid #6ee7b7;",
  };
  const s = styles[state] ?? styles.Off;
  return (
    <span
      style={{
        ...Object.fromEntries(
          s
            .split(";")
            .filter(Boolean)
            .map((p) => {
              const [k, v] = p.split(":");
              const key = k
                .trim()
                .replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
              return [key, v.trim()];
            }),
        ),
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: "4px",
        fontSize: "11px",
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      {state}
    </span>
  );
}

function SectionHeader({ num, title }: { num: number; title: string }) {
  return (
    <div
      style={{
        borderLeft: "4px solid oklch(0.45 0.12 255)",
        paddingLeft: "14px",
        marginBottom: "16px",
      }}
    >
      <h2
        style={{
          fontSize: "17px",
          fontWeight: 700,
          color: "oklch(0.22 0.06 255)",
          margin: 0,
          fontFamily: "'Segoe UI', Calibri, sans-serif",
          letterSpacing: "0.01em",
        }}
      >
        {num}. {title}
      </h2>
    </div>
  );
}

function NoteBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-ocid="note.panel"
      style={{
        borderLeft: "4px solid oklch(0.55 0.14 255)",
        background: "oklch(0.95 0.03 255)",
        borderRadius: "0 6px 6px 0",
        padding: "12px 16px",
        margin: "18px 0",
        fontSize: "12px",
        color: "oklch(0.28 0.05 255)",
        fontStyle: "italic",
        lineHeight: 1.6,
      }}
    >
      <strong style={{ fontStyle: "normal", color: "oklch(0.32 0.08 255)" }}>
        NOTE:{" "}
      </strong>
      {children}
    </div>
  );
}

function FigureCaption({ num, text }: { num: number; text: string }) {
  return (
    <p
      style={{
        textAlign: "center",
        fontSize: "11px",
        fontStyle: "italic",
        color: "oklch(0.5 0.01 250)",
        marginTop: "8px",
        marginBottom: "4px",
      }}
    >
      <strong style={{ fontStyle: "normal" }}>Figure {num}:</strong> {text}
    </p>
  );
}

function Screenshot({
  src,
  alt,
  figNum,
  caption,
}: { src: string; alt: string; figNum: number; caption: string }) {
  return (
    <div style={{ textAlign: "center", margin: "24px 0 28px" }}>
      <img
        src={src}
        alt={alt}
        style={{
          maxWidth: "100%",
          width: "100%",
          height: "auto",
          display: "block",
          margin: "0 auto",
          border: "1px solid oklch(0.82 0.04 255)",
          borderRadius: "4px",
          boxShadow: "0 2px 8px rgba(30,60,180,0.08)",
        }}
      />
      <FigureCaption num={figNum} text={caption} />
    </div>
  );
}

const thStyle: React.CSSProperties = {
  background: "oklch(0.22 0.06 255)",
  color: "oklch(0.97 0 0)",
  padding: "9px 12px",
  textAlign: "left",
  fontSize: "12px",
  fontWeight: 700,
  whiteSpace: "nowrap",
  borderBottom: "2px solid oklch(0.35 0.08 255)",
};

function tdStyle(alt: boolean): React.CSSProperties {
  return {
    padding: "8px 12px",
    fontSize: "12px",
    color: "oklch(0.22 0.03 250)",
    lineHeight: 1.5,
    background: alt ? "oklch(0.97 0.01 250)" : "oklch(1 0 0)",
    borderBottom: "1px solid oklch(0.91 0.01 250)",
    verticalAlign: "top",
  };
}

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "12px",
  border: "1px solid oklch(0.85 0.02 250)",
  borderRadius: "6px",
  overflow: "hidden",
  marginBottom: "8px",
};

// ── Main App ──────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div
      style={{
        background: "oklch(0.97 0.005 250)",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', Calibri, 'Helvetica Neue', Arial, sans-serif",
      }}
    >
      {/* Document container */}
      <div
        style={{
          maxWidth: "920px",
          margin: "0 auto",
          background: "oklch(1 0 0)",
          boxShadow:
            "0 0 40px rgba(30,60,180,0.08), 0 1px 3px rgba(30,60,180,0.05)",
          paddingBottom: "48px",
        }}
      >
        {/* ── Title Page ────────────────────────────────────────────────────── */}
        <div
          data-ocid="report.section"
          style={{
            padding: "72px 60px 56px",
            borderBottom: "2px solid oklch(0.88 0.03 255)",
            background: "oklch(1 0 0)",
          }}
        >
          {/* Top accent bar */}
          <div
            style={{
              height: "4px",
              background: "oklch(0.32 0.1 255)",
              borderRadius: "2px",
              marginBottom: "52px",
            }}
          />

          {/* Icon + Title block */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "20px",
              marginBottom: "36px",
            }}
          >
            <div
              style={{
                flexShrink: 0,
                marginTop: "4px",
                color: "oklch(0.32 0.1 255)",
              }}
            >
              <Shield size={36} strokeWidth={1.5} />
            </div>
            <div>
              <h1
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "oklch(0.18 0.04 255)",
                  margin: "0 0 8px",
                  lineHeight: 1.25,
                  letterSpacing: "0.01em",
                  fontFamily: "'Segoe UI', Calibri, sans-serif",
                }}
              >
                TrusHolding Entra ID Deployment Artifacts
              </h1>
              <p
                style={{
                  fontSize: "14px",
                  color: "oklch(0.42 0.07 255)",
                  margin: 0,
                  fontWeight: 500,
                  letterSpacing: "0.02em",
                }}
              >
                Location-Based Access Control &amp; <strong>MFA</strong>{" "}
                Implementation
              </p>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: "oklch(0.88 0.02 255)",
              marginBottom: "32px",
            }}
          />

          {/* Metadata rows */}
          <div style={{ maxWidth: "420px" }}>
            {[
              ["Date", "31-03-2026"],
              ["Prepared by", "Upsmart Solutions"],
              ["Account ID", "upsmart@durratalsaoud.onmicrosoft.com"],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  gap: "24px",
                  padding: "8px 0",
                  borderBottom: "1px solid oklch(0.93 0.01 250)",
                  alignItems: "baseline",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    color: "oklch(0.5 0.03 255)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    minWidth: "100px",
                    flexShrink: 0,
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    color: "oklch(0.22 0.03 250)",
                    fontWeight: 400,
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Document Body ─────────────────────────────────────────────────── */}
        <div style={{ padding: "48px 60px 0" }}>
          {/* ── Section 1: Security Groups ─────────────────────────────────── */}
          <section
            data-ocid="security_groups.section"
            className="report-section page-break"
            style={{ marginBottom: "48px" }}
          >
            <SectionHeader num={1} title="Security Groups Configuration" />

            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.7,
                color: "oklch(0.28 0.02 250)",
                textAlign: "justify",
                marginBottom: "20px",
              }}
            >
              The following security groups have been provisioned within{" "}
              <strong>Microsoft Entra ID</strong> to facilitate location-based
              access control. Each group is configured as a Security group type,
              with membership types defined to support both{" "}
              <strong>dynamic</strong> and assigned user allocation.{" "}
              <strong>Dynamic Groups</strong> leverage automated rule-based
              membership to streamline user management across geographic
              regions.
            </p>

            <table style={tableStyle}>
              <thead>
                <tr>
                  {[
                    "Group Name",
                    "Object ID",
                    "Group Type",
                    "Membership Type",
                  ].map((h) => (
                    <th key={h} style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {securityGroups.map((g, i) => (
                  <tr
                    key={g.objectId}
                    data-ocid={`security_groups.item.${i + 1}`}
                  >
                    <td style={{ ...tdStyle(i % 2 === 1), fontWeight: 600 }}>
                      {g.name}
                    </td>
                    <td
                      style={{
                        ...tdStyle(i % 2 === 1),
                        fontFamily: "'Courier New', monospace",
                        fontSize: "11px",
                        color: "oklch(0.4 0.04 255)",
                      }}
                    >
                      {g.objectId}
                    </td>
                    <td style={tdStyle(i % 2 === 1)}>{g.type}</td>
                    <td style={tdStyle(i % 2 === 1)}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontSize: "11px",
                          fontWeight: 600,
                          background:
                            g.membership === "Dynamic"
                              ? "oklch(0.93 0.04 255)"
                              : "oklch(0.93 0.03 145)",
                          color:
                            g.membership === "Dynamic"
                              ? "oklch(0.3 0.1 255)"
                              : "oklch(0.28 0.08 145)",
                          border:
                            g.membership === "Dynamic"
                              ? "1px solid oklch(0.7 0.1 255)"
                              : "1px solid oklch(0.65 0.1 145)",
                        }}
                      >
                        {g.membership}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <NoteBox>
              Dynamic membership rules are configured for automated user
              assignment based on location.
            </NoteBox>

            <Screenshot
              src="/assets/whatsapp_image_2026-04-01_at_7.58.40_am-019d46e0-6c58-766b-b3d8-b915f857cef0.jpeg"
              alt="Security Groups Configuration in Microsoft Entra ID"
              figNum={1}
              caption="Security Groups Configuration in Microsoft Entra ID"
            />
          </section>

          {/* ── Section 2: Conditional Access Policies ─────────────────────── */}
          <section
            data-ocid="conditional_access.section"
            className="report-section page-break"
            style={{ marginBottom: "48px" }}
          >
            <SectionHeader num={2} title="Conditional Access Policies" />

            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.7,
                color: "oklch(0.28 0.02 250)",
                textAlign: "justify",
                marginBottom: "20px",
              }}
            >
              The <strong>Conditional Access</strong> policies listed below have
              been implemented to enforce{" "}
              <strong>Multi-Factor Authentication (MFA)</strong> for users
              accessing organizational resources based on their geographic
              location. These policies are applied to user-created policy sets
              and are currently in <strong>Report-only</strong> mode pending
              full enforcement. <strong>Conditional Access Policies</strong>{" "}
              ensure that authentication requirements are dynamically applied
              based on the user's access origin.
            </p>

            <table style={tableStyle}>
              <thead>
                <tr>
                  {[
                    "Policy Name",
                    "Created By",
                    "State",
                    "Creation Date",
                    "Modified Date",
                  ].map((h) => (
                    <th key={h} style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {conditionalPolicies.map((p, i) => (
                  <tr
                    key={p.name}
                    data-ocid={`conditional_access.item.${i + 1}`}
                  >
                    <td
                      style={{
                        ...tdStyle(i % 2 === 1),
                        fontWeight: p.createdBy === "user" ? 600 : 400,
                        maxWidth: "280px",
                      }}
                    >
                      {p.name}
                    </td>
                    <td style={tdStyle(i % 2 === 1)}>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 500,
                          color:
                            p.createdBy === "Microsoft-managed"
                              ? "oklch(0.4 0.08 255)"
                              : "oklch(0.32 0.05 250)",
                        }}
                      >
                        {p.createdBy}
                      </span>
                    </td>
                    <td style={tdStyle(i % 2 === 1)}>
                      <StateBadge state={p.state} />
                    </td>
                    <td
                      style={{ ...tdStyle(i % 2 === 1), whiteSpace: "nowrap" }}
                    >
                      {p.created}
                    </td>
                    <td style={{ ...tdStyle(i % 2 === 1), fontSize: "11px" }}>
                      {p.modified}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Screenshot
              src="/assets/whatsapp_image_2026-04-01_at_7.58.44_am-019d46e0-6a1f-7183-817b-fdba16d25325.jpeg"
              alt="Conditional Access Policies for Location-Based MFA"
              figNum={2}
              caption="Conditional Access Policies for Location-Based MFA"
            />
          </section>

          {/* ── Section 3: Named Locations ─────────────────────────────────── */}
          <section
            data-ocid="named_locations.section"
            className="report-section page-break"
            style={{ marginBottom: "48px" }}
          >
            <SectionHeader num={3} title="Named Locations Configuration" />

            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.7,
                color: "oklch(0.28 0.02 250)",
                textAlign: "justify",
                marginBottom: "20px",
              }}
            >
              <strong>Named Locations</strong> define the geographic boundaries
              used by <strong>Conditional Access</strong> policies to enforce
              location-based <strong>MFA</strong>. Each location is configured
              using country-based IP ranges to accurately identify user access
              origins and apply the appropriate authentication controls. This
              geo-based enforcement ensures that users are authenticated in
              accordance with their designated regional security policies.
            </p>

            <table style={tableStyle}>
              <thead>
                <tr>
                  {[
                    "Name",
                    "Location Type",
                    "Trusted",
                    "Conditional Access Policy",
                    "Creation Date",
                    "Modified Date",
                  ].map((h) => (
                    <th key={h} style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {namedLocations.map((loc, i) => (
                  <tr
                    key={loc.name}
                    data-ocid={`named_locations.item.${i + 1}`}
                  >
                    <td style={{ ...tdStyle(i % 2 === 1), fontWeight: 600 }}>
                      {loc.name}
                    </td>
                    <td
                      style={{ ...tdStyle(i % 2 === 1), whiteSpace: "nowrap" }}
                    >
                      {loc.locationType}
                    </td>
                    <td style={tdStyle(i % 2 === 1)}>
                      <span
                        style={{
                          fontWeight: 600,
                          color:
                            loc.trusted === "Yes"
                              ? "oklch(0.28 0.08 145)"
                              : "oklch(0.5 0.02 250)",
                        }}
                      >
                        {loc.trusted}
                      </span>
                    </td>
                    <td
                      style={{
                        ...tdStyle(i % 2 === 1),
                        fontSize: "11px",
                        maxWidth: "200px",
                      }}
                    >
                      {loc.policy}
                    </td>
                    <td
                      style={{
                        ...tdStyle(i % 2 === 1),
                        fontSize: "11px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {loc.created}
                    </td>
                    <td
                      style={{
                        ...tdStyle(i % 2 === 1),
                        fontSize: "11px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {loc.modified}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Screenshot
              src="/assets/whatsapp_image_2026-04-01_at_7.58.49_am-019d46e0-6a8f-71fc-a119-b7ac46d66c02.jpeg"
              alt="Named Locations Configuration in Entra ID"
              figNum={3}
              caption="Named Locations Configuration in Entra ID"
            />
          </section>
        </div>
      </div>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <footer
        data-ocid="report.section"
        className="no-print"
        style={{
          maxWidth: "920px",
          margin: "0 auto",
          background: "oklch(0.22 0.06 255)",
          padding: "14px 60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            color: "oklch(0.72 0.04 255)",
            fontWeight: 600,
            letterSpacing: "0.05em",
          }}
        >
          Confidential | Upsmart Solutions
        </span>
        <span style={{ fontSize: "11px", color: "oklch(0.62 0.04 255)" }}>
          TrusHolding Entra ID — Deployment Artifacts &nbsp;·&nbsp; 31-03-2026
        </span>
      </footer>

      {/* Caffeine attribution */}
      <div
        style={{
          textAlign: "center",
          padding: "12px",
          fontSize: "11px",
          color: "oklch(0.55 0.02 250)",
        }}
      >
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          style={{ color: "oklch(0.45 0.1 255)", textDecoration: "none" }}
          target="_blank"
          rel="noreferrer"
        >
          Built with ♥ using caffeine.ai
        </a>
      </div>
    </div>
  );
}
