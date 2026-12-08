function SkillGroup({ group }) {
  return (
    <article className="skill-card" data-spotlight>
      <h3>{group.category}</h3>
      <ul className="tag-list" aria-label={`${group.category} skills`}>
        {group.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
}

export default SkillGroup;
