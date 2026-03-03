import React, { useState, useEffect } from 'react';
import { Layout, Card, Button, ProgressBar } from '../components/ui';

function Admin() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSessions: 0,
    averageImprovement: 0,
    totalUsers: 0,
    popularSubjects: {}
  });

  const fetchSessions = React.useCallback(async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin');
      if (response.ok) {
        const data = await response.json();
        setSessions(data.sessions || []);
        calculateStats(data.sessions || []);
      }
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const calculateStats = (sessionsData) => {
    const totalSessions = sessionsData.length;
    const uniqueUsers = new Set(sessionsData.map(s => s.username)).size;

    const validImprovements = sessionsData
      .filter(s => s.confidenceAfter && s.confidenceBefore)
      .map(s => (s.confidenceAfter - s.confidenceBefore) * 10);

    const averageImprovement = validImprovements.length > 0
      ? validImprovements.reduce((a, b) => a + b, 0) / validImprovements.length
      : 0;

    const subjectCounts = {};
    sessionsData.forEach(s => {
      if (s.subject) {
        subjectCounts[s.subject] = (subjectCounts[s.subject] || 0) + 1;
      }
    });

    setStats({
      totalSessions,
      averageImprovement: Math.round(averageImprovement),
      totalUsers: uniqueUsers,
      popularSubjects: subjectCounts
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getImprovementColor = (improvement) => {
    if (improvement > 20) return 'text-green-600';
    if (improvement > 0) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRatingStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating)) + (rating % 1 ? '⭐' : '');
  };

  if (loading) {
    return (
      <Layout className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading admin dashboard...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout className="py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2 font-serif">Admin Dashboard</h1>
          <p className="text-neutral-600">Overview of all learning sessions and platform analytics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-neutral-900">{stats.totalSessions}</p>
            <p className="text-sm text-neutral-600">Total Sessions</p>
          </Card>

          <Card className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-neutral-900">{stats.averageImprovement}%</p>
            <p className="text-sm text-neutral-600">Avg Improvement</p>
          </Card>

          <Card className="text-center">
            <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-accent-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-neutral-900">{stats.totalUsers}</p>
            <p className="text-sm text-neutral-600">Active Users</p>
          </Card>

          <Card className="text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-neutral-900">
              {Object.entries(stats.popularSubjects).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
            </p>
            <p className="text-sm text-neutral-600">Top Subject</p>
          </Card>
        </div>

        {/* Popular Subjects Chart */}
        {Object.keys(stats.popularSubjects).length > 0 && (
          <Card>
            <h3 className="text-xl font-semibold text-neutral-900 mb-6">Subject Popularity</h3>
            <div className="space-y-4">
              {Object.entries(stats.popularSubjects)
                .sort((a, b) => b[1] - a[1])
                .map(([subject, count]) => (
                  <div key={subject}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-neutral-700">{subject}</span>
                      <span className="text-sm text-neutral-500">{count} sessions</span>
                    </div>
                    <ProgressBar
                      value={(count / stats.totalSessions) * 100}
                      color="primary"
                    />
                  </div>
                ))}
            </div>
          </Card>
        )}

        {/* Sessions Table */}
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-neutral-900">Recent Learning Sessions</h3>
            <Button onClick={fetchSessions} variant="outline" size="sm">
              Refresh Data
            </Button>
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-neutral-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="text-lg font-medium text-neutral-700 mb-2">No Sessions Found</h4>
              <p className="text-neutral-500">Learning sessions will appear here once users start taking assessments.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-neutral-200">
                <thead className="bg-neutral-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                      User & Session
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                      Subject & Topic
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                      Confidence
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                      Rating
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-neutral-200">
                  {sessions.slice(0, 10).map((session, index) => {
                    const improvement = session.confidenceAfter && session.confidenceBefore
                      ? (session.confidenceAfter - session.confidenceBefore) * 10
                      : null;

                    return (
                      <tr key={index} className="hover:bg-neutral-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-neutral-900">
                              {session.username || 'Anonymous'}
                            </div>
                            <div className="text-sm text-neutral-500">
                              {session.learningStyle || 'N/A'} preferred
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-neutral-900">
                              {session.subject || 'N/A'}
                            </div>
                            <div className="text-sm text-neutral-500">
                              {session.topic || 'N/A'}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-neutral-900">
                            {session.confidenceBefore ? `${session.confidenceBefore * 10}%` : 'N/A'}
                            {session.confidenceAfter && (
                              <>
                                <span className="mx-1">→</span>
                                <span className="font-medium">{session.confidenceAfter * 10}%</span>
                              </>
                            )}
                          </div>
                          {improvement !== null && (
                            <div className={`text-sm font-medium ${getImprovementColor(improvement)}`}>
                              {improvement >= 0 ? '+' : ''}{improvement}%
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-neutral-900">
                            {session.rating ? getRatingStars(session.rating) : 'No rating'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">
                          {session.createdAt ? formatDate(session.createdAt) : 'N/A'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {sessions.length > 10 && (
            <div className="mt-6 text-center">
              <p className="text-sm text-neutral-500">
                Showing 10 of {sessions.length} sessions
              </p>
            </div>
          )}
        </Card>
      </div>
    </Layout>
  );
}

export default Admin;