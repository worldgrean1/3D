import React from 'react';
import SectionPanel from '../components/SectionPanel';
import AssetCard from '../components/AssetCard';

const AssetCardsSection = () => (
  <div className="mt-8">
    <SectionPanel title="Asset Cards">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AssetCard name="Environment_Skybox" type="Texture 8K" status="online" size="245 MB" />
        <AssetCard name="Hero_Character_Rig" type="3D Model" status="processing" size="42 MB" />
        <AssetCard name="Level_1_Geometry" type="Scene Data" status="online" size="1.2 GB" />
        <AssetCard name="Weapon_Particles" type="VFX" status="offline" size="8 MB" />
      </div>
    </SectionPanel>
  </div>
);

export default AssetCardsSection;
