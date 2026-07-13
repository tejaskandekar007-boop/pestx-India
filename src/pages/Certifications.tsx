import { Layout } from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Download, Award, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const certifications = [
  {
    title: "ISO 9001 Certification",
    description: "Quality Management System certification ensuring consistent service delivery and customer satisfaction.",
    file: "/PestX India ISO 9001.pdf",
    icon: Award,
    color: "text-blue-600"
  },
  {
    title: "ISO 22000 Certification",
    description: "Food Safety Management System certification for safe pest control in food industry environments.",
    file: "/PestX India ISO 22000.pdf",
    icon: Shield,
    color: "text-green-600"
  },
  {
    title: "HACCP Certification",
    description: "Hazard Analysis and Critical Control Points certification for food safety management.",
    file: "/PestX India HACCP.pdf",
    icon: CheckCircle,
    color: "text-purple-600"
  },
  {
    title: "Business License",
    description: "Official business license authorizing pest control operations across India.",
    file: "/PestX India License.pdf",
    icon: FileText,
    color: "text-orange-600"
  },
  {
    title: "NIPHM Training Certificate",
    description: "National Institute of Plant Health Management training certification for professional pest management.",
    file: "/NIPHM Training.pdf",
    icon: Award,
    color: "text-indigo-600"
  },
  {
    title: "MSME Registration",
    description: "Micro, Small and Medium Enterprises registration certificate.",
    file: "/MSME Registration-1.pdf",
    icon: FileText,
    color: "text-red-600"
  }
];

const Certifications = () => {
  return (
    <Layout>
      <Helmet>
        <title>Certifications & Documentation - PestX India</title>
        <meta name="description" content="View PestX India's certifications including ISO 9001, ISO 22000, HACCP, and professional licenses. Trusted and certified pest control services." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Certifications & Documentation
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Our commitment to quality and safety is backed by industry-leading certifications and professional training.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-muted ${cert.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{cert.title}</CardTitle>
                      </div>
                    </div>
                    <CardDescription className="mt-2">
                      {cert.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full">
                      <a href={cert.file} target="_blank" rel="noopener noreferrer">
                        <Download className="w-4 h-4 mr-2" />
                        View Certificate
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Certifications Matter */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Why Our Certifications Matter</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Quality Assurance</h3>
                  <p className="text-muted-foreground">
                    Our ISO certifications ensure we follow international standards for quality management and service delivery.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Safety Standards</h3>
                  <p className="text-muted-foreground">
                    HACCP and ISO 22000 certifications demonstrate our commitment to food safety and safe pest control practices.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Professional Training</h3>
                  <p className="text-muted-foreground">
                    Our team is trained by NIPHM, ensuring expert knowledge in modern pest management techniques.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Legal Compliance</h3>
                  <p className="text-muted-foreground">
                    All our operations are fully licensed and compliant with government regulations and industry standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Certifications;
