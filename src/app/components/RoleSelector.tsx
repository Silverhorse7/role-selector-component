import { useState } from 'react';
import { ChevronDown, Check, X } from 'lucide-react';

interface Role {
  fullName: string; // namespace.resource_type.actor
  description: string;
}

interface Namespace {
  id: string;
  name: string;
  roles: Role[];
}

// Mock data
const namespaces: Namespace[] = [
  {
    id: 'platform',
    name: 'Platform',
    roles: [
      {
        fullName: 'platform.project.owner',
        description: 'Full access to all project resources and permissions. Can manage project settings, billing, and member access.',
      },
      {
        fullName: 'platform.project.admin',
        description: 'Administrative access to project resources. Can manage most project settings and resources but cannot modify billing.',
      },
      {
        fullName: 'platform.project.editor',
        description: 'Can view and modify most project resources. Cannot manage access control or project settings.',
      },
      {
        fullName: 'platform.project.viewer',
        description: 'Read-only access to all project resources. Cannot make any modifications.',
      },
      {
        fullName: 'platform.deployment.manager',
        description: 'Can create, update, and delete deployments. Has full control over deployment configurations and rollouts.',
      },
      {
        fullName: 'platform.deployment.viewer',
        description: 'Read-only access to deployment information. Can view deployment status and logs.',
      },
      {
        fullName: 'platform.service.admin',
        description: 'Full administrative access to services. Can configure, start, stop, and delete services.',
      },
      {
        fullName: 'platform.service.developer',
        description: 'Can deploy and manage service versions. Can view logs and metrics.',
      },
    ],
  },
  {
    id: 'storage',
    name: 'Storage',
    roles: [
      {
        fullName: 'storage.bucket.owner',
        description: 'Full control over storage buckets and their contents. Can manage bucket lifecycle, access policies, and billing.',
      },
      {
        fullName: 'storage.bucket.admin',
        description: 'Can manage bucket settings and objects. Cannot modify billing or ownership settings.',
      },
      {
        fullName: 'storage.object.creator',
        description: 'Can upload and create new objects in storage buckets. Cannot modify existing objects.',
      },
      {
        fullName: 'storage.object.viewer',
        description: 'Read-only access to storage objects. Can download and view object metadata.',
      },
      {
        fullName: 'storage.object.admin',
        description: 'Full control over storage objects. Can create, update, delete, and manage object permissions.',
      },
    ],
  },
  {
    id: 'compute',
    name: 'Compute',
    roles: [
      {
        fullName: 'compute.instance.admin',
        description: 'Full administrative access to compute instances. Can create, modify, start, stop, and delete instances.',
      },
      {
        fullName: 'compute.instance.operator',
        description: 'Can start, stop, and restart instances. Cannot create new instances or modify configurations.',
      },
      {
        fullName: 'compute.instance.viewer',
        description: 'Read-only access to compute instances. Can view instance details, metrics, and logs.',
      },
      {
        fullName: 'compute.network.admin',
        description: 'Full control over networking resources. Can manage VPCs, subnets, firewalls, and load balancers.',
      },
      {
        fullName: 'compute.network.viewer',
        description: 'Read-only access to network configurations and topology.',
      },
    ],
  },
  {
    id: 'security',
    name: 'Security',
    roles: [
      {
        fullName: 'security.policy.admin',
        description: 'Can create and manage security policies. Has full control over access controls and compliance settings.',
      },
      {
        fullName: 'security.policy.viewer',
        description: 'Read-only access to security policies and compliance reports.',
      },
      {
        fullName: 'security.secret.admin',
        description: 'Full access to secrets management. Can create, update, rotate, and delete secrets.',
      },
      {
        fullName: 'security.secret.accessor',
        description: 'Can access and read secret values. Cannot modify or delete secrets.',
      },
      {
        fullName: 'security.audit.reviewer',
        description: 'Can view audit logs and security reports. Read-only access to all security events.',
      },
    ],
  },
];

// Helper function to format role name for display
function formatRoleName(fullName: string): string {
  const parts = fullName.split('.');
  if (parts.length < 3) return fullName;
  
  const resourceType = parts[1];
  const actor = parts[2];
  
  // Capitalize first letter of each word
  const formattedResourceType = resourceType.charAt(0).toUpperCase() + resourceType.slice(1);
  const formattedActor = actor.charAt(0).toUpperCase() + actor.slice(1);
  
  return `${formattedResourceType} ${formattedActor}`;
}

export function RoleSelector() {
  const [selectedNamespace, setSelectedNamespace] = useState<string>(namespaces[0].id);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const currentNamespace = namespaces.find(ns => ns.id === selectedNamespace);

  const handleRoleSelect = (roleFullName: string) => {
    setSelectedRole(roleFullName);
    setIsDialogOpen(false);
  };

  return (
    <div>
      {/* Trigger Button */}
      <button
        onClick={() => setIsDialogOpen(true)}
        className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
      >
        {selectedRole ? formatRoleName(selectedRole) : 'Select a role'}
      </button>

      {/* Dialog/Modal */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsDialogOpen(false)}
          />
          
          {/* Dialog Content */}
          <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[85vh] overflow-hidden mx-4">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-semibold">Select a Role</h2>
                <p className="text-sm text-gray-600 mt-1">Choose a namespace and then select a role</p>
              </div>
              <button
                onClick={() => setIsDialogOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(85vh-140px)]">
              {/* Namespace Selector */}
              <div className="mb-6">
                <label className="block mb-2 text-sm font-medium">Namespace</label>
                <div className="relative inline-block w-full max-w-xs">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg flex items-center justify-between hover:border-gray-400 transition-colors"
                  >
                    <span>{currentNamespace?.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isDropdownOpen && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                      {namespaces.map((namespace) => (
                        <button
                          key={namespace.id}
                          onClick={() => {
                            setSelectedNamespace(namespace.id);
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center justify-between transition-colors first:rounded-t-lg last:rounded-b-lg"
                        >
                          <span>{namespace.name}</span>
                          {selectedNamespace === namespace.id && (
                            <Check className="w-4 h-4 text-blue-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Roles Grid */}
              <div>
                <h3 className="mb-3 text-sm font-medium">Available Roles ({currentNamespace?.roles.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentNamespace?.roles.map((role) => (
                    <button
                      key={role.fullName}
                      onClick={() => handleRoleSelect(role.fullName)}
                      className={`bg-white border rounded-lg p-4 text-left hover:shadow-md transition-all ${
                        selectedRole === role.fullName
                          ? 'border-blue-500 ring-2 ring-blue-200'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{formatRoleName(role.fullName)}</h4>
                        {selectedRole === role.fullName && (
                          <div className="bg-blue-500 rounded-full p-1 flex-shrink-0 ml-2">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed mb-3">{role.description}</p>
                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-500 font-mono">{role.fullName}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}