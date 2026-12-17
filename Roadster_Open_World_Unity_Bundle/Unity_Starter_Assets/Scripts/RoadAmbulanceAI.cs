using UnityEngine;
using UnityEngine.AI;

[RequireComponent(typeof(NavMeshAgent))]
public class RoadAmbulanceAI : MonoBehaviour
{
    public NavMeshAgent agent;
    public Transform victimTarget;
    public GameObject paramedicTeam;
    public float stopDistance = 5.5f;

    void Awake() { if (!agent) agent = GetComponent<NavMeshAgent>(); }

    public void DispatchTo(Transform target)
    {
        victimTarget = target;
        if (agent && victimTarget) agent.SetDestination(victimTarget.position);
    }

    void Update()
    {
        if (!victimTarget || !agent) return;
        if (!agent.pathPending && agent.remainingDistance <= stopDistance)
        {
            agent.isStopped = true;
            if (paramedicTeam && !paramedicTeam.activeSelf) paramedicTeam.SetActive(true);
        }
    }
}
