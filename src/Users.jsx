import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { Link } from "react-router-dom";

export default function Users() {
  const [profiles, setProfiles] = useState([]);
  const [meId, setMeId] = useState("");
  //отправлена заявка
  const [friendProcess, setFriendProcess] = useState([]);
  //в друзьях
  const [friendTrue, setFriendTrue] = useState([]);

  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.auth.getUser();
      setMeId(data?.user?.id ?? null);
    }

    loadData();
  }, []);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("profiles").select("id, email");

      setProfiles(data);
    }

    load();
  }, []);

  //кто уже в друзьях
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase
        .from("friendship")
        .select("id, requester_id, addressee_id, status")
        .or(`requester_id.eq.${meId}, addressee_id.eq.${meId}`)
        .eq("status", true);

      setFriendTrue(data);
    }
    loadData();
  }, [meId]);

  //кто отправил заявку в друзья
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase
        .from("friendship")
        .select("id, requester_id, addressee_id, status")
        .or(`requester_id.eq.${meId}, addressee_id.eq.${meId}`)
        .eq("status", false);

      setFriendProcess(data);
    }
    loadData();
  }, [meId]);

  //кто не в друзьях

  return (
    <div>
      <h2>Пользователи</h2>
      <ul>
        {profiles.map((element) => (
          <li key={element.id}>
            <Link to={`/chat/${element.id}`}>{element.email}</Link>
            <button>Добавить в друзья</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
