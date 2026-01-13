import Link from 'next/link';
import axios from 'axios';

export async function getServerSideProps(ctx) {
  const { username } = ctx.query;
  try {
    const { status, data } = await axios.get(`${process.env.API_ENDPOINT}/04/users/${username}`, {
      headers: {
        authorization: process.env.API_TOKEN,
      },
    });

    // console.log(data);

    if (status === 404) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        user: data,
      },
    };
  } catch (error) {
    console.log('error:', error);
    return {
      notFound: true,
    };
  }
}

function UserPage({ user }) {
  return (
    <div>
      <div>
        <Link href="/" passHref>
          Back to home
        </Link>
      </div>
      <hr />
      <div style={{ display: 'flex' }}>
        {/* <img src={user.profile_picture} alt={user.username} width={150} height={150} /> */}
        <div>
          <div>
            <b>Username:</b> {user.username}
          </div>
          {/* <div>
            <b>Full name:</b> {user.first_name} {user.last_name}
          </div> */}
          <div>
            <b>Email:</b> {user.email}
          </div>
          <div>
            <b>Company:</b> {user.company.name}
          </div>
          {/* <div>
            <b>Job title:</b> {user.job_title}
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default UserPage;
