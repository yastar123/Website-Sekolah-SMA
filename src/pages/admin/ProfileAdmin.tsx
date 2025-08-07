import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useData } from '../../hooks/useData';

const ProfileAdmin: React.FC = () => {
  const { schoolProfile, setSchoolProfile } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [editingMission, setEditingMission] = useState<string>('');
  const [editingMissionIndex, setEditingMissionIndex] = useState<number>(-1);

  const handleSaveProfile = () => {
    setIsEditing(false);
    alert('Profil sekolah berhasil disimpan!');
  };

  const handleAddMission = () => {
    if (editingMission.trim()) {
      const newMissions = [...schoolProfile.mission, editingMission.trim()];
      setSchoolProfile({ ...schoolProfile, mission: newMissions });
      setEditingMission('');
    }
  };

  const handleEditMission = (index: number) => {
    setEditingMissionIndex(index);
    setEditingMission(schoolProfile.mission[index]);
  };

  const handleSaveMission = () => {
    if (editingMission.trim()) {
      const newMissions = [...schoolProfile.mission];
      newMissions[editingMissionIndex] = editingMission.trim();
      setSchoolProfile({ ...schoolProfile, mission: newMissions });
      setEditingMissionIndex(-1);
      setEditingMission('');
    }
  };

  const handleDeleteMission = (index: number) => {
    const newMissions = schoolProfile.mission.filter((_, i) => i !== index);
    setSchoolProfile({ ...schoolProfile, mission: newMissions });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Profil Sekolah</h1>
            <p className="text-gray-600 mt-2">Kelola informasi profil sekolah</p>
          </div>
          <button
            onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            {isEditing ? <Save className="h-4 w-4 mr-2" /> : <Edit2 className="h-4 w-4 mr-2" />}
            {isEditing ? 'Simpan' : 'Edit Profil'}
          </button>
        </div>

        {/* School Name */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Nama Sekolah</h2>
          {isEditing ? (
            <input
              type="text"
              value={schoolProfile.name}
              onChange={(e) => setSchoolProfile({ ...schoolProfile, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          ) : (
            <p className="text-gray-700 text-lg">{schoolProfile.name}</p>
          )}
        </div>

        {/* Vision */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Visi</h2>
          {isEditing ? (
            <textarea
              value={schoolProfile.vision}
              onChange={(e) => setSchoolProfile({ ...schoolProfile, vision: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
          ) : (
            <p className="text-gray-700 leading-relaxed">{schoolProfile.vision}</p>
          )}
        </div>

        {/* Mission */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Misi</h2>
            {isEditing && (
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={editingMission}
                  onChange={(e) => setEditingMission(e.target.value)}
                  placeholder="Tambah misi baru..."
                  className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={editingMissionIndex >= 0 ? handleSaveMission : handleAddMission}
                  className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors text-sm"
                >
                  <Plus className="h-4 w-4" />
                </button>
                {editingMissionIndex >= 0 && (
                  <button
                    onClick={() => {
                      setEditingMissionIndex(-1);
                      setEditingMission('');
                    }}
                    className="bg-gray-600 text-white px-3 py-1 rounded-md hover:bg-gray-700 transition-colors text-sm"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="space-y-3">
            {schoolProfile.mission.map((mission, index) => (
              <div key={index} className="flex items-center group">
                <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2 py-1 rounded-full mr-3">
                  {index + 1}
                </span>
                <span className="flex-1 text-gray-700">{mission}</span>
                {isEditing && (
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1 ml-2">
                    <button
                      onClick={() => handleEditMission(index)}
                      className="bg-blue-600 text-white p-1 rounded hover:bg-blue-700 transition-colors"
                    >
                      <Edit2 className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => handleDeleteMission(index)}
                      className="bg-red-600 text-white p-1 rounded hover:bg-red-700 transition-colors"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Sejarah</h2>
          {isEditing ? (
            <textarea
              value={schoolProfile.history}
              onChange={(e) => setSchoolProfile({ ...schoolProfile, history: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={5}
            />
          ) : (
            <p className="text-gray-700 leading-relaxed">{schoolProfile.history}</p>
          )}
        </div>

        {/* Principal */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Kepala Sekolah</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama</label>
              {isEditing ? (
                <input
                  type="text"
                  value={schoolProfile.principal.name}
                  onChange={(e) => setSchoolProfile({
                    ...schoolProfile,
                    principal: { ...schoolProfile.principal, name: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-700">{schoolProfile.principal.name}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Foto URL</label>
              {isEditing ? (
                <input
                  type="text"
                  value={schoolProfile.principal.photo}
                  onChange={(e) => setSchoolProfile({
                    ...schoolProfile,
                    principal: { ...schoolProfile.principal, photo: e.target.value }
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-700 truncate">{schoolProfile.principal.photo}</p>
              )}
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
            {isEditing ? (
              <textarea
                value={schoolProfile.principal.message}
                onChange={(e) => setSchoolProfile({
                  ...schoolProfile,
                  principal: { ...schoolProfile.principal, message: e.target.value }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">{schoolProfile.principal.message}</p>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ProfileAdmin;