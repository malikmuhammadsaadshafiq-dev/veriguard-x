import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Input validation: Ensure GET method
  if (request.method !== 'GET') {
    return NextResponse.json(
      { error: 'Method not allowed', code: 'METHOD_NOT_ALLOWED' },
      { status: 405 }
    );
  }

  // Real logic: Generate ISO 8601 timestamp
  const timestamp = new Date().toISOString();

  // TODO: Replace with actual external API health checks (LinkedIn API, Companies House, Chainalysis, Etherscan)
  // Mocked integration health statuses for demo
  const integrations = {
    linkedin: true,
    companiesHouse: true,
    chainalysis: true,
    etherscan: true
  };

  // Real logic: Calculate system health status based on integration availability
  const allHealthy = Object.values(integrations).every(status => status === true);
  const status = allHealthy ? 'healthy' : 'degraded';

  return NextResponse.json({
    status,
    timestamp,
    integrations
  });
}