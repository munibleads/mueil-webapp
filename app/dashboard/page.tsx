import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, TrendingUp, TrendingDown, DollarSign, Shield, Clock, AlertCircle, Users, MapPin, Building2, Activity } from "lucide-react"
import Image from "next/image"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

import data from "./data.json"

export default function Page() {
  // Realistic banking scale calculations
  const totalCustomers = 247500 // Realistic bank customer base
  const criticalCustomers = 12450 // 5% of total
  const warningCustomers = 37125 // 15% of total  
  const healthyCustomers = 197925 // 80% of total
  
  const totalExposure = 187500000 // ر.س 187.5M in projected shortfalls
  const criticalExposure = 89000000 // ر.س 89M in critical exposure
  const averageDistressScore = 0.34 // Realistic average
  
  // Regional breakdown
  const regions = {
    "Riyadh": { customers: 99000, critical: 4980, exposure: 35600000 },
    "Jeddah": { customers: 74250, critical: 3725, exposure: 26700000 },
    "Dammam": { customers: 49500, critical: 2480, exposure: 17800000 },
    "Other": { customers: 24750, critical: 1265, exposure: 8900000 }
  }
  
  // Account type breakdown
  const accountTypes = {
    "Premium": { customers: 74250, critical: 1240, exposure: 8900000 },
    "Standard": { customers: 173250, critical: 11210, exposure: 178600000 }
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              {/* Header Section */}
              <div className="px-4 lg:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Risk Management Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Monitor {totalCustomers.toLocaleString()} customers across Saudi Arabia</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      <Shield className="w-4 h-4 mr-1" />
                      AI-Powered
                    </Badge>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      <Activity className="w-4 h-4 mr-1" />
                      Live Monitoring
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Summary Cards */}
              <div className="px-4 lg:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-red-700 dark:text-red-300">Critical Alerts</CardTitle>
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-red-700 dark:text-red-300">{criticalCustomers.toLocaleString()}</div>
                      <p className="text-xs text-red-600 dark:text-red-400">
                        {((criticalCustomers / totalCustomers) * 100).toFixed(1)}% of customers
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-orange-200 bg-orange-50 dark:bg-orange-950/20 dark:border-orange-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">Warning Alerts</CardTitle>
                      <AlertCircle className="h-4 w-4 text-orange-600" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-orange-700 dark:text-orange-300">{warningCustomers.toLocaleString()}</div>
                      <p className="text-xs text-orange-600 dark:text-orange-400">
                        {((warningCustomers / totalCustomers) * 100).toFixed(1)}% of customers
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20 dark:border-blue-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Exposure</CardTitle>
                      <DollarSign className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-blue-700 dark:text-blue-300 flex items-center gap-2">
                        <Image
                          src="/saudi riyal logo.png"
                          alt="Saudi Riyal"
                          width={24}
                          height={24}
                          className="inline-block"
                        />
                        {(totalExposure / 1000000).toFixed(1)}M
                      </div>
                      <p className="text-xs text-blue-600 dark:text-blue-400">
                        Projected shortfalls
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-green-200 bg-green-50 dark:bg-green-950/20 dark:border-green-800">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">Healthy Customers</CardTitle>
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-green-700 dark:text-green-300">{healthyCustomers.toLocaleString()}</div>
                      <p className="text-xs text-green-600 dark:text-green-400">
                        {((healthyCustomers / totalCustomers) * 100).toFixed(1)}% of customers
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Regional Analysis */}
              <div className="px-4 lg:px-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Regional Risk Analysis
                    </CardTitle>
                    <CardDescription>Risk distribution across major Saudi cities</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {Object.entries(regions).map(([region, stats]) => (
                        <div key={region} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{region}</span>
                            <Badge variant={stats.critical > 3000 ? "destructive" : stats.critical > 1000 ? "secondary" : "default"}>
                              {stats.critical.toLocaleString()}
                            </Badge>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Customers</span>
                              <span>{stats.customers.toLocaleString()}</span>
                            </div>
                            <Progress value={(stats.critical / stats.customers) * 100} className="h-2" />
                            <div className="flex justify-between text-xs text-gray-500">
                              <span>Exposure</span>
                              <span className="flex items-center gap-1">
                                <Image
                                  src="/saudi riyal logo.png"
                                  alt="Saudi Riyal"
                                  width={12}
                                  height={12}
                                  className="inline-block"
                                />
                                {(stats.exposure / 1000000).toFixed(1)}M
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Account Type Analysis */}
              <div className="px-4 lg:px-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="h-5 w-5" />
                      Account Type Risk Profile
                    </CardTitle>
                    <CardDescription>Risk analysis by customer account tier</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {Object.entries(accountTypes).map(([type, stats]) => (
                        <div key={type} className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">{type} Accounts</h3>
                            <Badge variant={type === "Premium" ? "default" : "secondary"}>
                              {stats.customers.toLocaleString()} customers
                            </Badge>
                          </div>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm">Critical Cases</span>
                              <span className="text-sm font-medium">{stats.critical.toLocaleString()}</span>
                            </div>
                            <Progress 
                              value={(stats.critical / stats.customers) * 100} 
                              className="h-2"
                            />
                            <div className="flex justify-between text-xs text-gray-500">
                              <span>Risk Rate</span>
                              <span>{((stats.critical / stats.customers) * 100).toFixed(1)}%</span>
                            </div>
                            <div className="flex justify-between text-xs text-gray-500">
                              <span>Total Exposure</span>
                              <span className="flex items-center gap-1">
                                <Image
                                  src="/saudi riyal logo.png"
                                  alt="Saudi Riyal"
                                  width={12}
                                  height={12}
                                  className="inline-block"
                                />
                                {(stats.exposure / 1000000).toFixed(1)}M
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Risk Distribution Chart */}
              <div className="px-4 lg:px-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Risk Distribution</CardTitle>
                    <CardDescription>Customer distribution by risk level and AI distress score</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">High Risk (Critical)</span>
                        <div className="flex items-center gap-2">
                          <Progress value={(criticalCustomers / totalCustomers) * 100} className="w-32" />
                          <span className="text-sm text-red-600 font-medium">{criticalCustomers.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Medium Risk (Warning)</span>
                        <div className="flex items-center gap-2">
                          <Progress value={(warningCustomers / totalCustomers) * 100} className="w-32" />
                          <span className="text-sm text-orange-600 font-medium">{warningCustomers.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Low Risk (Healthy)</span>
                        <div className="flex items-center gap-2">
                          <Progress value={(healthyCustomers / totalCustomers) * 100} className="w-32" />
                          <span className="text-sm text-green-600 font-medium">{healthyCustomers.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Customer Risk Table */}
              <div className="px-4 lg:px-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Sample Customer Risk Analysis</CardTitle>
                    <CardDescription>Representative sample of customers flagged by AI model (showing 10 of {totalCustomers.toLocaleString()} total customers)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-2">Customer</th>
                            <th className="text-left py-3 px-2">Region</th>
                            <th className="text-left py-3 px-2">Account Type</th>
                            <th className="text-left py-3 px-2">Risk Level</th>
                            <th className="text-left py-3 px-2">Distress Score</th>
                            <th className="text-left py-3 px-2">Balance</th>
                            <th className="text-left py-3 px-2">Credit Util.</th>
                            <th className="text-left py-3 px-2">Projected Shortfall</th>
                            <th className="text-left py-3 px-2">Alert Type</th>
                            <th className="text-left py-3 px-2">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.map((customer) => (
                            <tr key={customer.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                              <td className="py-3 px-2">
                                <div>
                                  <div className="font-medium">{customer.customerName}</div>
                                  <div className="text-xs text-gray-500">{customer.accountNumber}</div>
                                </div>
                              </td>
                              <td className="py-3 px-2">
                                <Badge variant="outline">{customer.region}</Badge>
                              </td>
                              <td className="py-3 px-2">
                                <Badge variant={customer.accountType === "Premium" ? "default" : "secondary"}>
                                  {customer.accountType}
                                </Badge>
                              </td>
                              <td className="py-3 px-2">
                                <Badge 
                                  variant={customer.riskLevel === "High" ? "destructive" : 
                                         customer.riskLevel === "Medium" ? "secondary" : "default"}
                                >
                                  {customer.riskLevel}
                                </Badge>
                              </td>
                              <td className="py-3 px-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-16 bg-gray-200 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full ${
                                        customer.distressScore > 0.7 ? 'bg-red-500' :
                                        customer.distressScore > 0.4 ? 'bg-orange-500' : 'bg-green-500'
                                      }`}
                                      style={{ width: `${customer.distressScore * 100}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-xs">{(customer.distressScore * 100).toFixed(0)}%</span>
                                </div>
                              </td>
                              <td className="py-3 px-2">
                                <span className={`${customer.balance < 0 ? 'text-red-600' : 'text-green-600'} flex items-center gap-1`}>
                                  <Image
                                    src="/saudi riyal logo.png"
                                    alt="Saudi Riyal"
                                    width={12}
                                    height={12}
                                    className="inline-block"
                                  />
                                  {customer.balance.toLocaleString()}
                                </span>
                              </td>
                              <td className="py-3 px-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-16 bg-gray-200 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full ${
                                        customer.utilization > 0.8 ? 'bg-red-500' :
                                        customer.utilization > 0.6 ? 'bg-orange-500' : 'bg-green-500'
                                      }`}
                                      style={{ width: `${customer.utilization * 100}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-xs">{(customer.utilization * 100).toFixed(0)}%</span>
                                </div>
                              </td>
                              <td className="py-3 px-2">
                                {customer.projectedShortfall > 0 ? (
                                  <span className="text-red-600 flex items-center gap-1">
                                    <Image
                                      src="/saudi riyal logo.png"
                                      alt="Saudi Riyal"
                                      width={12}
                                      height={12}
                                      className="inline-block"
                                    />
                                    {customer.projectedShortfall.toLocaleString()}
                                  </span>
                                ) : (
                                  <span className="text-green-600">No shortfall</span>
                                )}
                              </td>
                              <td className="py-3 px-2">
                                <Badge 
                                  variant={customer.alertType === "Financial Distress" ? "destructive" :
                                         customer.alertType === "Payment Delinquency" ? "secondary" :
                                         customer.alertType === "Overdraft Risk" ? "destructive" :
                                         customer.alertType === "Cash Flow Warning" ? "secondary" : "default"}
                                >
                                  {customer.alertType}
                                </Badge>
                              </td>
                              <td className="py-3 px-2">
                                <Badge 
                                  variant={customer.status === "Critical" ? "destructive" :
                                         customer.status === "Warning" ? "secondary" : "default"}
                                >
                                  {customer.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* AI Model Performance */}
              <div className="px-4 lg:px-6">
                <Card>
                  <CardHeader>
                    <CardTitle>AI Model Performance</CardTitle>
                    <CardDescription>Financial distress prediction accuracy and model metrics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{(averageDistressScore * 100).toFixed(1)}%</div>
                        <div className="text-sm text-gray-600">Average Distress Score</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">94.2%</div>
                        <div className="text-sm text-gray-600">Prediction Accuracy</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600 flex items-center gap-2">
                          <Image
                            src="/saudi riyal logo.png"
                            alt="Saudi Riyal"
                            width={24}
                            height={24}
                            className="inline-block"
                          />
                          {(criticalExposure / 1000000).toFixed(1)}M
                        </div>
                        <div className="text-sm text-gray-600">Critical Exposure</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{totalCustomers.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Total Customers</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
