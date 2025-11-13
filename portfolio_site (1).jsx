import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Portfolio() {
  const handleHireMeClick = () => {
    window.open('mailto:merigezah@gmail.com?subject=Inquiry%20from%20Portfolio&body=Hello%20Meri,%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity.', '_blank');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-12">
      <section>
        <h1 className="text-4xl font-bold mb-4">Portfolio</h1>
        <p className="text-lg text-gray-700 max-w-3xl">
          I build business apps, automate workflows, and shape data into clarity using
          Power Apps, Power Automate, Power BI, SharePoint, Azure, and AI. This
          portfolio showcases the systems I've crafted to transform complex
          processes into smooth digital experiences.
        </p>
      </section>

      {/* Project Showcase */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Project Showcases</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Project 1 */}
          <Card className="rounded-2xl shadow-sm border">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-xl font-semibold">Sanitation Tracking App</h3>
              <p><strong>Problem:</strong> Multiple sites tracked sanitation inconsistently with no centralized visibility.</p>
              <p><strong>Solution:</strong> Power Apps system for activity logging, validation, and historical review.</p>
              <p><strong>Tools:</strong> Power Apps, SharePoint, Power Automate, GIS tagging.</p>
              <p><strong>Outcome:</strong> Improved tracking accuracy and reduced reporting gaps.</p>
            </CardContent>
          </Card>

          {/* Project 2 */}
          <Card className="rounded-2xl shadow-sm border">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-xl font-semibold">Invoice Processing Automation</h3>
              <p><strong>Problem:</strong> Finance teams spent hours manually entering invoice data.</p>
              <p><strong>Solution:</strong> Automated extraction and approval routing using AI Builder.</p>
              <p><strong>Tools:</strong> AI Builder, Power Automate, SharePoint.</p>
              <p><strong>Outcome:</strong> Reduced manual entry by 60 percent.</p>
            </CardContent>
          </Card>

          {/* Project 3 */}
          <Card className="rounded-2xl shadow-sm border">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-xl font-semibold">Sales Analytics Dashboard</h3>
              <p><strong>Problem:</strong> Leadership lacked unified visibility into sales performance.</p>
              <p><strong>Solution:</strong> Developed KPI dashboard with forecasting and segmentation.</p>
              <p><strong>Tools:</strong> Power BI, SQL, Azure Data Factory.</p>
              <p><strong>Outcome:</strong> Improved reporting accuracy by 22 percent.</p>
            </CardContent>
          </Card>

          {/* Project 4 */}
          <Card className="rounded-2xl shadow-sm border">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-xl font-semibold">Enterprise Governance Alignment App</h3>
              <p><strong>Problem:</strong> Programs struggled with fragmented IT investments and inconsistent standards.</p>
              <p><strong>Solution:</strong> Supported governance review workflows and built tools for intake, documentation, and routing.</p>
              <p><strong>Tools:</strong> Power Apps, SharePoint, Power Automate.</p>
              <p><strong>Outcome:</strong> Improved visibility into investments and decision readiness.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>Power Platform</div>
          <div>SharePoint</div>
          <div>Azure</div>
          <div>Data Analytics</div>
          <div>AI Integration</div>
          <div>SQL & ETL</div>
          <div>Automation</div>
          <div>UX for Business Apps</div>
        </div>
      </section>

      {/* Ways I Work */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Ways I Work</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Translate business needs into scalable digital systems.</li>
          <li>Prioritize governance and secure environment design.</li>
          <li>Communicate clearly with both technical and non-technical teams.</li>
          <li>Document solutions so they thrive beyond the handoff.</li>
        </ul>
      </section>

      {/* Contact */}
      <section className="text-center py-10">
        <Button className="px-6 py-3 text-lg rounded-xl" onClick={handleHireMeClick}>
          Hire Me
        </Button>
      </section>
    </div>
  );
}
